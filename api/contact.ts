export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, service, budget, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "clgrizvan@gmail.com";

  if (!apiKey) {
    return res.status(500).json({ error: "RESEND_API_KEY environment variable is not configured." });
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
<head>
  <meta charset="utf-8">
  <title>New Project Inquiry</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #0d0d0d; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #ffffff;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #141414; border: 1px solid rgba(255, 59, 0, 0.25); border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
    <div style="background: linear-gradient(135deg, #1f110c 0%, #141414 100%); padding: 32px 32px 24px; border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
      <div style="display: inline-block; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #FF3B00; font-weight: 600; margin-bottom: 8px;">depox studio</div>
      <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #ffffff;">New Project Inquiry</h1>
      <p style="margin: 6px 0 0; font-size: 14px; color: rgba(255, 255, 255, 0.6);">You received a new inquiry from your portfolio website.</p>
    </div>
    
    <div style="padding: 32px;">
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: rgba(255, 255, 255, 0.5); width: 120px;">Client Name:</td>
          <td style="padding: 10px 0; font-size: 15px; color: #ffffff; font-weight: 600;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: rgba(255, 255, 255, 0.5);">Email Address:</td>
          <td style="padding: 10px 0; font-size: 15px; color: #FF3B00;"><a href="mailto:${safeEmail}" style="color: #FF3B00; text-decoration: none;">${safeEmail}</a></td>
        </tr>
        ${safePhone ? `<tr>
          <td style="padding: 10px 0; font-size: 13px; color: rgba(255, 255, 255, 0.5);">Phone / WA:</td>
          <td style="padding: 10px 0; font-size: 15px; color: #ffffff;"><a href="https://wa.me/${safePhone.replace(/[^0-9]/g, '')}" style="color: #ffffff; text-decoration: none;">${safePhone}</a></td>
        </tr>` : ''}
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: rgba(255, 255, 255, 0.5);">Service:</td>
          <td style="padding: 10px 0; font-size: 15px; color: #ffffff; font-weight: 500;">${safeService}</td>
        </tr>
        ${budget ? `<tr>
          <td style="padding: 10px 0; font-size: 13px; color: rgba(255, 255, 255, 0.5);">Budget:</td>
          <td style="padding: 10px 0; font-size: 15px; color: #ffffff;">${safeBudget}</td>
        </tr>` : ''}
      </table>
      
      <div style="background-color: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255, 255, 255, 0.4); margin-bottom: 10px;">Project Details / Message:</div>
        <div style="font-size: 14px; line-height: 1.6; color: #f0f0f0; white-space: pre-wrap;">${safeMessage}</div>
      </div>

      <div style="text-align: center; margin-top: 24px;">
        <a href="mailto:${safeEmail}?subject=Re:%20Inquiry%20regarding%20${encodeURIComponent(safeService)}%20-%20depox%20studio" style="display: inline-block; background-color: #FF3B00; color: #ffffff; text-decoration: none; font-weight: 500; font-size: 14px; padding: 12px 28px; border-radius: 9999px;">Reply to ${safeName}</a>
      </div>
    </div>
    
    <div style="background-color: #0a0a0a; padding: 16px 32px; border-top: 1px solid rgba(255, 255, 255, 0.06); text-align: center; font-size: 12px; color: rgba(255, 255, 255, 0.35);">
      Sent automatically via depox studio contact form powered by Resend
    </div>
  </div>
</body>
</html>
`;

  try {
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

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.message || "Failed to send email via Resend.",
      });
    }

    return res.status(200).json({ success: true, id: data.id });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "Internal server error." });
  }
}
