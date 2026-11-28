export interface SendEmailPayload {
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail({
  name,
  email,
  message,
}: SendEmailPayload): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "aliframadhani@example.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  // If Resend API key is not configured, run mock mode (great for local testing without crashing)
  if (!apiKey) {
    console.log("-----------------------------------------");
    console.log("[DEV MODE] Resend API key not configured. Mocking email delivery:");
    console.log(`From: ${name} <${email}>`);
    console.log(`To: ${toEmail}`);
    console.log(`Message: ${message}`);
    console.log("-----------------------------------------");
    return {
      success: true,
      messageId: "mock-" + Date.now(),
    };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    // Escape HTML to prevent injection
    const sanitize = (str: string) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const safeName = sanitize(name);
    const safeEmail = sanitize(email);
    const safeMessage = sanitize(message).replace(/\n/g, "<br/>");

    const response = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Portfolio Inquiry from ${safeName}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #1D9BF0; border-bottom: 2px solid #1D9BF0; padding-bottom: 8px;">New Message from Portfolio Website</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <h3 style="color: #555;">Message:</h3>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; white-space: pre-wrap;">${safeMessage}</div>
        </div>
      `,
    });

    if (response.error) {
      console.error("Resend API error:", response.error);
      return { success: false, error: response.error.message };
    }

    return { success: true, messageId: response.data?.id };
  } catch (err) {
    console.error("Failed to send email:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}

