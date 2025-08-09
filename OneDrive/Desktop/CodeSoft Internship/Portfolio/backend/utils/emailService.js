const nodemailer = require('nodemailer');
const logger = require('./logger');

class EmailService {
  constructor() {
    this.transporter = null;
    this.initialize();
  }

  async initialize() {
    try {
      // Create transporter with Gmail SMTP (you can change this to your preferred email service)
      this.transporter = nodemailer.createTransporter({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER, // Your Gmail address
          pass: process.env.EMAIL_APP_PASSWORD // Your Gmail App Password (not regular password)
        }
      });

      // Verify transporter configuration
      await this.transporter.verify();
      logger.info('Email service initialized successfully');
    } catch (error) {
      logger.error('Failed to initialize email service:', error);
      
      // Fallback to ethereal email for development/testing
      if (process.env.NODE_ENV !== 'production') {
        try {
          const testAccount = await nodemailer.createTestAccount();
          this.transporter = nodemailer.createTransporter({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false,
            auth: {
              user: testAccount.user,
              pass: testAccount.pass
            }
          });
          logger.info('Using Ethereal email for testing');
        } catch (etherealError) {
          logger.error('Failed to setup Ethereal email:', etherealError);
        }
      }
    }
  }

  async sendContactEmail(contactData) {
    if (!this.transporter) {
      throw new Error('Email service not initialized');
    }

    const { name, email, subject, message } = contactData;

    // Email to you (portfolio owner)
    const ownerEmail = {
      from: process.env.EMAIL_USER || email,
      to: 'btanmay8114@gmail.com', // Your email address
      subject: `Portfolio Contact: ${subject}`,
      html: this.generateOwnerEmailTemplate(name, email, subject, message),
      text: `
New contact form submission:
Name: ${name}
Email: ${email}
Subject: ${subject}
Message: ${message}
      `
    };

    // Confirmation email to the sender
    const confirmationEmail = {
      from: process.env.EMAIL_USER || 'btanmay8114@gmail.com',
      to: email,
      subject: 'Thank you for contacting me - Tanmay Bhatnagar',
      html: this.generateConfirmationEmailTemplate(name),
      text: `
Hi ${name},

Thank you for reaching out through my portfolio website. I have received your message and will get back to you soon.

Best regards,
Tanmay Bhatnagar
      `
    };

    try {
      // Send email to portfolio owner
      const ownerResult = await this.transporter.sendMail(ownerEmail);
      logger.info(`Contact email sent successfully to owner: ${ownerResult.messageId}`);

      // Send confirmation email to sender
      const confirmationResult = await this.transporter.sendMail(confirmationEmail);
      logger.info(`Confirmation email sent successfully to sender: ${confirmationResult.messageId}`);

      return {
        success: true,
        ownerMessageId: ownerResult.messageId,
        confirmationMessageId: confirmationResult.messageId,
        previewUrl: process.env.NODE_ENV !== 'production' ? 
          nodemailer.getTestMessageUrl(ownerResult) : null
      };
    } catch (error) {
      logger.error('Failed to send email:', error);
      throw error;
    }
  }

  generateOwnerEmailTemplate(name, email, subject, message) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Form Submission</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 10px 10px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #555; }
            .value { background: white; padding: 10px; border-radius: 5px; border-left: 4px solid #667eea; }
            .message-content { min-height: 100px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 0.9em; }
        </style>
    </head>
    <body>
        <div class="header">
            <h2>🚀 New Portfolio Contact Form Submission</h2>
            <p>You have received a new message through your portfolio website.</p>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">👤 Name:</div>
                <div class="value">${name}</div>
            </div>
            <div class="field">
                <div class="label">✉️ Email:</div>
                <div class="value"><a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a></div>
            </div>
            <div class="field">
                <div class="label">📋 Subject:</div>
                <div class="value">${subject}</div>
            </div>
            <div class="field">
                <div class="label">💬 Message:</div>
                <div class="value message-content">${message.replace(/\n/g, '<br>')}</div>
            </div>
            <div class="field">
                <div class="label">🕒 Received:</div>
                <div class="value">${new Date().toLocaleString()}</div>
            </div>
        </div>
        <div class="footer">
            <p>This email was sent from your portfolio contact form.</p>
        </div>
    </body>
    </html>
    `;
  }

  generateConfirmationEmailTemplate(name) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank you for contacting me</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px 10px 0 0; text-align: center; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 10px 10px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 0.9em; }
            .social-links { text-align: center; margin: 20px 0; }
            .social-links a { display: inline-block; margin: 0 10px; color: #667eea; text-decoration: none; }
        </style>
    </head>
    <body>
        <div class="header">
            <h2>🙏 Thank You for Contacting Me!</h2>
            <p>Hi ${name},</p>
        </div>
        <div class="content">
            <p>Thank you for reaching out through my portfolio website. I really appreciate you taking the time to send me a message.</p>
            
            <p>I have received your message and will get back to you as soon as possible, typically within 24-48 hours.</p>
            
            <p>In the meantime, feel free to:</p>
            <ul>
                <li>Check out my other projects on GitHub</li>
                <li>Connect with me on LinkedIn</li>
                <li>Explore more about my work and skills</li>
            </ul>
            
            <div class="social-links">
                <a href="https://github.com/tanmay081104" target="_blank">🐙 GitHub</a>
                <a href="https://www.linkedin.com/in/tanmay-bhatnagar-626266263/" target="_blank">💼 LinkedIn</a>
            </div>
            
            <p>Looking forward to connecting with you!</p>
            
            <p>Best regards,<br>
            <strong>Tanmay Bhatnagar</strong><br>
            BTech Computer Science Engineer</p>
        </div>
        <div class="footer">
            <p>This is an automated confirmation email. Please do not reply to this email.</p>
        </div>
    </body>
    </html>
    `;
  }
}

module.exports = new EmailService();
