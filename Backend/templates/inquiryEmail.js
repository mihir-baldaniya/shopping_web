function inquiryEmail(data) {
  return `
    <!doctype html>
    <html lang="en">
      <body style="margin: 0; padding: 0; background: #eff1f4; font-family: Arial, sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td align="center" style="padding: 32px 16px;">
              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                style="max-width: 600px; background: #ffffff; border: 1px solid #e5e9ef; border-radius: 20px;"
              >
                <!-- Header -->
                <tr>
                  <td style="padding: 28px 32px; background: #172033; border-radius: 20px 20px 0 0;">
                    <p style="margin: 0 0 18px; color: #c8d2e0; font-size: 14px; font-weight: bold;">
                      SHOPPING
                    </p>

                    <h1 style="margin: 0; color: #ffffff; font-size: 26px;">
                      New product inquiry
                    </h1>

                    <p style="margin: 10px 0 0; color: #c8d2e0; font-size: 14px;">
                      Someone has asked about a product on your website.
                    </p>
                  </td>
                </tr>

                <!-- Product details -->
                <tr>
                  <td style="padding: 30px 32px 12px;">
                    <p style="margin: 0 0 12px; color: #4b6084; font-size: 13px; font-weight: bold;">
                      PRODUCT DETAILS
                    </p>

                    <div style="padding: 20px; background: #eff1f4; border-radius: 14px;">
                      <p style="margin: 0 0 12px; color: #172033; font-size: 20px; font-weight: bold;">
                        ${data.product_name}
                      </p>

                      <p style="margin: 0; color: #536075; font-size: 14px;">
                        Product key: <strong>${data.product_key}</strong>
                      </p>
                    </div>
                  </td>
                </tr>

                <!-- Customer details -->
                <tr>
                  <td style="padding: 22px 32px 12px;">
                    <p style="margin: 0 0 16px; color: #4b6084; font-size: 13px; font-weight: bold;">
                      CUSTOMER DETAILS
                    </p>

                    <p style="margin: 0 0 12px; color: #536075; font-size: 14px;">
                      Name<br />
                      <strong style="display: inline-block; margin-top: 5px; color: #172033; font-size: 16px;">
                        ${data.name}
                      </strong>
                    </p>

                    <p style="margin: 0; color: #536075; font-size: 14px;">
                      Email<br />
                      <strong style="display: inline-block; margin-top: 5px; color: #172033; font-size: 16px;">
                        ${data.email}
                      </strong>
                    </p>
                  </td>
                </tr>

                <!-- Inquiry message -->
                <tr>
                  <td style="padding: 22px 32px 32px;">
                    <p style="margin: 0 0 12px; color: #4b6084; font-size: 13px; font-weight: bold;">
                      MESSAGE
                    </p>

                    <div style="padding: 20px; border: 1px solid #e5e9ef; border-radius: 14px; color: #394960; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">
                      ${data.description}
                    </div>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="padding: 20px 32px; border-top: 1px solid #e5e9ef; color: #8a929d; font-size: 12px;">
                    Shopping · Product inquiry notification
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

module.exports = inquiryEmail;