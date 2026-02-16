const nodemailer = require('nodemailer');

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Send email helper
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to,
      subject,
      html,
      text
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: error.message };
  }
};

// Send welcome email
const sendWelcomeEmail = async (user) => {
  return sendEmail({
    to: user.email,
    subject: 'Bienvenue sur Mahdia Blue & Green!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007d90;">Bienvenue sur Mahdia Blue & Green!</h2>
        <p>Bonjour ${user.firstName || user.username},</p>
        <p>Votre compte a été créé avec succès. Nous sommes ravis de vous accueillir sur notre plateforme dédiée à l'économie bleue et verte de Mahdia.</p>
        <p>Explorez nos articles, participez aux événements et contribuez à la communauté!</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
        <p style="color: #999; font-size: 0.8em;">
          Cet email a été envoyé par l'équipe Mahdia Blue & Green.<br>
          Pour toute question, contactez-nous à ${process.env.EMAIL_FROM || 'contact@mahdia-bg.tn'}
        </p>
      </div>
    `
  });
};

// Send contact reply email
const sendContactReply = async (contact, replyMessage) => {
  return sendEmail({
    to: contact.email,
    subject: `Re: ${contact.subject || 'Votre message de contact'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007d90;">Mahdia Blue & Green</h2>
        <p>Bonjour ${contact.name || contact.firstName},</p>
        <p>${replyMessage.replace(/\n/g, '<br>')}</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
        <p style="color: #666; font-size: 0.9em;">
          <strong>Votre message original :</strong><br>
          ${contact.message.replace(/\n/g, '<br>')}
        </p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
        <p style="color: #999; font-size: 0.8em;">
          Cet email a été envoyé par l'équipe Mahdia Blue & Green.<br>
          Pour toute question, contactez-nous à ${process.env.EMAIL_FROM || 'contact@mahdia-bg.tn'}
        </p>
      </div>
    `
  });
};

// Send event reminder email
const sendEventReminder = async (user, event) => {
  return sendEmail({
    to: user.email,
    subject: `Rappel: ${event.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007d90;">Rappel d'événement</h2>
        <p>Bonjour ${user.firstName || user.username},</p>
        <p>Vous avez un événement à venir :</p>
        <div style="background: #f0f9fa; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <h3 style="margin-top: 0; color: #007d90;">${event.title}</h3>
          <p><strong>Date :</strong> ${new Date(event.eventData?.startDate).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
          ${event.eventData?.location ? `<p><strong>Lieu :</strong> ${event.eventData.location}</p>` : ''}
          ${event.eventData?.isOnline ? `<p><strong>Lien :</strong> <a href="${event.eventData.meetingLink}">${event.eventData.meetingLink}</a></p>` : ''}
        </div>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
        <p style="color: #999; font-size: 0.8em;">
          Mahdia Blue & Green - Plateforme d'économie bleue et verte
        </p>
      </div>
    `
  });
};

// Send password reset email
const sendPasswordResetEmail = async (user, resetUrl) => {
  return sendEmail({
    to: user.email,
    subject: 'Réinitialisation de mot de passe - Mahdia Blue & Green',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007d90;">Réinitialisation de mot de passe</h2>
        <p>Bonjour ${user.firstName || user.username},</p>
        <p>Vous avez demandé une réinitialisation de mot de passe. Cliquez sur le lien ci-dessous :</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="background: #007d90; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">
            Réinitialiser mon mot de passe
          </a>
        </div>
        <p style="color: #666; font-size: 0.9em;">Ce lien expire dans 1 heure. Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
        <p style="color: #999; font-size: 0.8em;">
          Mahdia Blue & Green - Plateforme d'économie bleue et verte
        </p>
      </div>
    `
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendContactReply,
  sendEventReminder,
  sendPasswordResetEmail
};
