function inquiryThankYouEmail() {
  return `
    <!doctype html>
    <html lang="en">
      <body style="margin: 0; padding: 32px 16px; background: #eff1f4; font-family: Arial, sans-serif;">
        <div style="max-width: 600px; margin: auto; overflow: hidden; border-radius: 20px; background: #ffffff;">
          <div style="padding: 30px; background: #172033; color: #ffffff;">
            <p style="margin: 0 0 18px; font-size: 14px; font-weight: bold;">
              SHOPPING
            </p>
            <h1 style="margin: 0; font-size: 26px;">
              Thank you for your inquiry
            </h1>
          </div>

          <div style="padding: 32px; color: #394960; font-size: 16px; line-height: 1.7;">
            <p style="margin-top: 0;">Hello,</p>

            <p>
              Your inquiry has been received successfully.
              Thank you for contacting us.
            </p>

            <p>
              Our team will review your message and get back to you soon.
            </p>

            <p style="margin-bottom: 0;">
              Regards,<br />
              <strong style="color: #172033;">Shopping Team</strong>
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
}

module.exports = inquiryThankYouEmail;