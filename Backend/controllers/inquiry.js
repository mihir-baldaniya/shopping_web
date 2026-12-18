const Inquiry = require("../models/inquiry");
const nodemailer = require("nodemailer");
const inquiryEmail = require("../templates/inquiryEmail");
const inquiryThankYouEmail = require("../templates/inquiryThankYouEmail");
require("dotenv").config();

async function handleInquiryInsert(req, resp) {
  try {
    // Save the inquiry
    const result = await Inquiry.create({
      name: req.body.name,
      email: req.body.email,
      description: req.body.description,
    });

    if (result) {
      // SMTP configuration
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      try {
        // Send the product inquiry to you
        await transporter.sendMail({
          from: `"${process.env.SENDER_NAME}" <${process.env.SMTP_USER}>`,
          to: "mihir.baldaniya23@gmail.com",
          subject: "New product inquiry! : " + req.body.product_name,
          html: inquiryEmail(req.body),
        });

        // Send a thank-you email to the visitor
        try {
          await transporter.sendMail({
            from: `"${process.env.SENDER_NAME}" <${process.env.SMTP_USER}>`,
            to: result.email,
            subject: "We received your inquiry",
            html: inquiryThankYouEmail(),
          });

          return resp.status(201).json({
            status: true,
            message: "Inquiry created",
            confirmationEmailSent: true,
          });
        } catch (replyError) {
          console.error("Thank-you email failed:", replyError);

          return resp.status(201).json({
            status: true,
            message: "Inquiry created",
            confirmationEmailSent: false,
          });
        }
      } catch (error) {
        return resp.status(201).json({
          status: true,
          message: "Inquiry created without email: " + error.message,
        });
      }
    } else {
      return resp.status(400).json({
        status: false,
        message: "Error",
      });
    }
  } catch (error) {
    return resp.status(400).json({
      status: false,
      message: error.message,
    });
  }
}

module.exports = { handleInquiryInsert };