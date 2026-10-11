import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv, type Plugin } from "vite"
import { VitePWA } from 'vite-plugin-pwa'

function resendDevApiPlugin(): Plugin {
  return {
    name: 'resend-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/contact' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk: Buffer) => { body += chunk.toString(); });
          req.on('end', async () => {
            try {
              const { name, email, phone, service, budget, message } = JSON.parse(body || '{}');

              if (!name || !email || !message) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Name, email, and message are required.' }));
                return;
              }

              const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
              const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
              const receiverEmail = env.CONTACT_RECEIVER_EMAIL || process.env.CONTACT_RECEIVER_EMAIL || "clgrizvan@gmail.com";

              if (!apiKey) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'RESEND_API_KEY is not defined in .env file.' }));
                return;
              }

              const safeName = String(name).slice(0, 100);
              const safeEmail = String(email).slice(0, 100);
              const safePhone = phone ? String(phone).slice(0, 50) : "";
              const safeService = service ? String(service).slice(0, 80) : "General Inquiry";
              const safeBudget = budget ? String(budget).slice(0, 50) : "Not specified";
              const safeMessage = String(message).slice(0, 2000);

              const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;background-color:#0d0d0d;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#ffffff;">
  <div style="max-width:600px;margin:0 auto;background-color:#141414;border:1px solid rgba(255,59,0,0.25);border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.5);">
    <div style="background:linear-gradient(135deg,#1f110c 0%,#141414 100%);padding:32px 32px 24px;border-bottom:1px solid rgba(255,255,255,0.08);">
      <div style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#FF3B00;font-weight:600;margin-bottom:8px;">depox studio</div>
      <h1 style="margin:0;font-size:24px;font-weight:600;color:#ffffff;">New Project Inquiry</h1>
      <p style="margin:6px 0 0;font-size:14px;color:rgba(255,255,255,0.6);">You received a new inquiry from your portfolio website.</p>
    </div>
    <div style="padding:32px;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        <tr><td style="padding:10px 0;font-size:13px;color:rgba(255,255,255,0.5);width:120px;">Client Name:</td><td style="padding:10px 0;font-size:15px;color:#ffffff;font-weight:600;">${safeName}</td></tr>
        <tr><td style="padding:10px 0;font-size:13px;color:rgba(255,255,255,0.5);">Email Address:</td><td style="padding:10px 0;font-size:15px;color:#FF3B00;"><a href="mailto:${safeEmail}" style="color:#FF3B00;text-decoration:none;">${safeEmail}</a></td></tr>
        ${safePhone ? `<tr><td style="padding:10px 0;font-size:13px;color:rgba(255,255,255,0.5);">Phone / WA:</td><td style="padding:10px 0;font-size:15px;color:#ffffff;">${safePhone}</td></tr>` : ''}
        <tr><td style="padding:10px 0;font-size:13px;color:rgba(255,255,255,0.5);">Service:</td><td style="padding:10px 0;font-size:15px;color:#ffffff;font-weight:500;">${safeService}</td></tr>
        ${budget ? `<tr><td style="padding:10px 0;font-size:13px;color:rgba(255,255,255,0.5);">Budget:</td><td style="padding:10px 0;font-size:15px;color:#ffffff;">${safeBudget}</td></tr>` : ''}
      </table>
      <div style="background-color:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:20px;margin-bottom:24px;">
        <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:rgba(255,255,255,0.4);margin-bottom:10px;">Message:</div>
        <div style="font-size:14px;line-height:1.6;color:#f0f0f0;white-space:pre-wrap;">${safeMessage}</div>
      </div>
      <div style="text-align:center;margin-top:24px;">
        <a href="mailto:${safeEmail}?subject=Re:%20Inquiry%20regarding%20${encodeURIComponent(safeService)}%20-%20depox%20studio" style="display:inline-block;background-color:#FF3B00;color:#ffffff;text-decoration:none;font-weight:500;font-size:14px;padding:12px 28px;border-radius:9999px;">Reply to ${safeName}</a>
      </div>
    </div>
  </div>
</body>
</html>`;

              const response = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${apiKey}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  from: "depox studio <onboarding@resend.dev>",
                  to: [receiverEmail],
                  reply_to: safeEmail,
                  subject: `New Project Inquiry: ${safeService} - ${safeName}`,
                  html,
                }),
              });

              const data = (await response.json()) as any;
              res.statusCode = response.ok ? 200 : response.status;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(response.ok ? { success: true, id: data.id } : { error: data.message || 'Resend error' }));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message || 'Internal error' }));
            }
          });
          return;
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [
    react(),
    resendDevApiPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['images/logo.png', 'images/logo-no_bg.png', 'project-1.png', 'project-2.png', 'project-3.png'],
      manifest: {
        name: 'depox studio',
        short_name: 'depox',
        description: 'We design websites that shape how customers feel online. Premium web design and development agency.',
        theme_color: '#FF3B00',
        background_color: '#080808',
        display: 'standalone',
        icons: [
          {
            src: '/images/logo-no_bg.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/images/logo.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/images/logo.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,mp4}'],
        maximumFileSizeToCacheInBytes: 5000000 // 5MB limit for caching
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
