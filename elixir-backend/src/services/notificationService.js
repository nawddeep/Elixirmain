const nodemailer = require('nodemailer');

/**
 * Notification Service
 * Handles email, SMS, and in-app notifications
 */
class NotificationService {
  constructor() {
    this.emailTransporter = null;
    this.initializeEmail();
  }

  /**
   * Initialize email transporter
   */
  initializeEmail() {
    try {
      this.emailTransporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      console.log('✅ Email transporter initialized');
    } catch (error) {
      console.error('❌ Failed to initialize email transporter:', error.message);
    }
  }

  /**
   * Send email notification
   */
  async sendEmail({ to, subject, html, text, attachments = [] }) {
    if (!this.emailTransporter) {
      console.warn('⚠️ Email transporter not initialized');
      return { success: false, error: 'Email service not available' };
    }

    try {
      const mailOptions = {
        from: `"${process.env.FROM_NAME || 'Elixir Education'}" <${process.env.FROM_EMAIL}>`,
        to,
        subject,
        html,
        text: text || this.stripHtml(html),
        attachments,
      };

      const result = await this.emailTransporter.sendMail(mailOptions);
      console.log(`📧 Email sent to ${to}: ${result.messageId}`);
      
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('❌ Email send error:', error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send inquiry confirmation email to student
   */
  async sendInquiryConfirmation(inquiry) {
    const brandName = inquiry.brand === 'institute' ? 'Elixir Institute' : 'Elixir School';
    const brandColor = inquiry.brand === 'institute' ? '#00d4ff' : '#50c878';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Inquiry Confirmation</title>
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, ${inquiry.brand === 'institute' ? '#0a192f' : '#0f2e22'} 0%, ${inquiry.brand === 'institute' ? '#112240' : '#1a4d35'} 100%); padding: 40px 30px; text-align: center;">
              <h1 style="color: ${brandColor}; margin: 0; font-size: 28px; font-weight: 700;">
                ${brandName}
              </h1>
              <p style="color: #ffffff; margin: 10px 0 0; font-size: 14px; opacity: 0.9;">
                Where Precision Meets Elegance
              </p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #333333; margin: 0 0 20px; font-size: 24px;">
                Thank You for Your Inquiry! 🎉
              </h2>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">
                Dear <strong>${inquiry.name}</strong>,
              </p>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">
                We have received your inquiry for <strong>${inquiry.course.toUpperCase()}</strong> program at ${brandName}. 
                Our admissions team will review your request and contact you within 24-48 hours.
              </p>
              
              <!-- Inquiry Details Box -->
              <div style="background-color: #f8f9fa; border-radius: 8px; padding: 20px; margin: 30px 0;">
                <h3 style="color: #333333; margin: 0 0 15px; font-size: 18px;">
                  📋 Your Inquiry Details
                </h3>
                <table width="100%" cellpadding="5" cellspacing="0">
                  <tr>
                    <td style="color: #888888; font-size: 14px; width: 120px;">Name:</td>
                    <td style="color: #333333; font-size: 14px; font-weight: 500;">${inquiry.name}</td>
                  </tr>
                  <tr>
                    <td style="color: #888888; font-size: 14px;">Phone:</td>
                    <td style="color: #333333; font-size: 14px; font-weight: 500;">${inquiry.phone}</td>
                  </tr>
                  ${inquiry.email ? `
                  <tr>
                    <td style="color: #888888; font-size: 14px;">Email:</td>
                    <td style="color: #333333; font-size: 14px; font-weight: 500;">${inquiry.email}</td>
                  </tr>
                  ` : ''}
                  <tr>
                    <td style="color: #888888; font-size: 14px;">Program:</td>
                    <td style="color: #333333; font-size: 14px; font-weight: 500;">${inquiry.course.toUpperCase()}</td>
                  </tr>
                  <tr>
                    <td style="color: #888888; font-size: 14px;">Reference ID:</td>
                    <td style="color: ${brandColor}; font-size: 14px; font-weight: 600;">${inquiry._id}</td>
                  </tr>
                </table>
              </div>
              
              <!-- What's Next -->
              <h3 style="color: #333333; margin: 30px 0 15px; font-size: 18px;">
                🚀 What Happens Next?
              </h3>
              <ol style="color: #666666; font-size: 15px; line-height: 1.8; padding-left: 20px; margin: 0;">
                <li>Our counselor will call you within 24-48 hours</li>
                <li>We'll discuss your requirements and answer questions</li>
                <li>Schedule a campus visit or demo class</li>
                <li>Complete the admission process</li>
              </ol>
              
              ${inquiry.requestCallback ? `
              <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 30px 0; border-radius: 0 8px 8px 0;">
                <p style="color: #856404; margin: 0; font-size: 14px;">
                  <strong>📞 Callback Requested:</strong> You've requested a callback. Our team will prioritize your call.
                </p>
              </div>
              ` : ''}
              
              <!-- CTA Button -->
              <div style="text-align: center; margin: 40px 0;">
                <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}/${inquiry.brand === 'institute' ? 'institute' : 'school'}" 
                   style="display: inline-block; background: ${brandColor}; color: ${inquiry.brand === 'institute' ? '#0a192f' : '#ffffff'}; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-size: 16px; font-weight: 600;">
                  Explore ${brandName}
                </a>
              </div>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="color: #888888; font-size: 14px; margin: 0 0 10px;">
                Need immediate assistance? Call us at <strong>+91-9876543210</strong>
              </p>
              <p style="color: #888888; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} Elixir Education Group. All rights reserved.
              </p>
              <div style="margin-top: 20px;">
                <a href="#" style="color: ${brandColor}; text-decoration: none; margin: 0 10px; font-size: 12px;">Website</a>
                <a href="#" style="color: ${brandColor}; text-decoration: none; margin: 0 10px; font-size: 12px;">Facebook</a>
                <a href="#" style="color: ${brandColor}; text-decoration: none; margin: 0 10px; font-size: 12px;">Instagram</a>
              </div>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: inquiry.email,
      subject: `✅ Inquiry Received - ${brandName}`,
      html,
    });
  }

  /**
   * Send notification to admin about new inquiry
   */
  async sendAdminNotification(inquiry) {
    const brandName = inquiry.brand === 'institute' ? 'Elixir Institute' : 'Elixir School';
    const adminEmail = process.env.ADMIN_EMAIL || process.env.FROM_EMAIL;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New Inquiry Alert</title>
      </head>
      <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f4f4f4;">
        <div style="max-width: 500px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="background-color: ${inquiry.brand === 'institute' ? '#0a192f' : '#0f2e22'}; padding: 20px; text-align: center;">
            <h2 style="color: ${inquiry.brand === 'institute' ? '#00d4ff' : '#50c878'}; margin: 0;">
              🔔 New Inquiry Alert
            </h2>
          </div>
          
          <div style="padding: 25px;">
            <p style="color: #333; font-size: 16px; margin: 0 0 20px;">
              A new inquiry has been submitted for <strong>${brandName}</strong>:
            </p>
            
            <table width="100%" cellpadding="8" cellspacing="0" style="border: 1px solid #eee; border-radius: 4px;">
              <tr style="background-color: #f8f9fa;">
                <td style="font-weight: bold; color: #666;">Name</td>
                <td style="color: #333;">${inquiry.name}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; color: #666;">Phone</td>
                <td style="color: #333;">${inquiry.phone}</td>
              </tr>
              <tr style="background-color: #f8f9fa;">
                <td style="font-weight: bold; color: #666;">Email</td>
                <td style="color: #333;">${inquiry.email || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="font-weight: bold; color: #666;">Course</td>
                <td style="color: #333;">${inquiry.course.toUpperCase()}</td>
              </tr>
              <tr style="background-color: #f8f9fa;">
                <td style="font-weight: bold; color: #666;">Callback</td>
                <td style="color: #333;">${inquiry.requestCallback ? '✅ Yes' : '❌ No'}</td>
              </tr>
              ${inquiry.message ? `
              <tr>
                <td style="font-weight: bold; color: #666;">Message</td>
                <td style="color: #333;">${inquiry.message}</td>
              </tr>
              ` : ''}
            </table>
            
            <div style="text-align: center; margin-top: 25px;">
              <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}/admin/inquiries" 
                 style="display: inline-block; background-color: #3b82f6; color: white; text-decoration: none; padding: 12px 30px; border-radius: 6px; font-weight: 500;">
                View in Dashboard
              </a>
            </div>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #888;">
            Inquiry ID: ${inquiry._id} | Received: ${new Date().toLocaleString()}
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: adminEmail,
      subject: `🔔 New ${inquiry.course.toUpperCase()} Inquiry - ${inquiry.name}`,
      html,
    });
  }

  /**
   * Send inquiry status update to student
   */
  async sendStatusUpdate(inquiry, newStatus, notes = '') {
    const statusMessages = {
      contacted: 'Our team has reviewed your inquiry and will be reaching out to you shortly.',
      interested: 'Great news! We\'ve noted your interest and will schedule a detailed discussion.',
      enrolled: 'Congratulations! 🎉 Your enrollment has been confirmed. Welcome to the Elixir family!',
      not_interested: 'Thank you for considering us. We hope to serve you in the future.',
    };

    const brandName = inquiry.brand === 'institute' ? 'Elixir Institute' : 'Elixir School';
    const message = statusMessages[newStatus] || 'Your inquiry status has been updated.';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Inquiry Status Update</title>
      </head>
      <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f4f4f4;">
        <div style="max-width: 500px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; padding: 30px;">
          <h2 style="color: #333; margin: 0 0 20px;">Inquiry Status Update</h2>
          
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            Dear ${inquiry.name},
          </p>
          
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            ${message}
          </p>
          
          <div style="background-color: #f0f9ff; border-left: 4px solid #3b82f6; padding: 15px; margin: 20px 0;">
            <p style="margin: 0; color: #1e40af; font-weight: 500;">
              Status: ${newStatus.replace('_', ' ').toUpperCase()}
            </p>
          </div>
          
          ${notes ? `
          <p style="color: #666; font-size: 14px; font-style: italic;">
            Note: ${notes}
          </p>
          ` : ''}
          
          <p style="color: #888; font-size: 14px; margin-top: 30px;">
            Best regards,<br>
            ${brandName} Admissions Team
          </p>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: inquiry.email,
      subject: `📋 Inquiry Update - ${brandName}`,
      html,
    });
  }

  /**
   * Strip HTML tags from string
   */
  stripHtml(html) {
    return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  }

  /**
   * Verify email configuration
   */
  async verifyEmailConfig() {
    if (!this.emailTransporter) {
      return { success: false, error: 'Email transporter not initialized' };
    }

    try {
      await this.emailTransporter.verify();
      return { success: true, message: 'Email configuration verified' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

// Create singleton instance
const notificationService = new NotificationService();

module.exports = notificationService;