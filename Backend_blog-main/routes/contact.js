const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { protect, authorize } = require('../middleware/auth');
const nodemailer = require('nodemailer');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { firstName, lastName, email, subject, message, name } = req.body;

        // Validate required fields
        if (!email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Email et message sont requis'
            });
        }

        // Create contact
        const contact = await Contact.create({
            firstName,
            lastName,
            name: name || `${firstName} ${lastName}`,
            email,
            subject,
            message
        });

        res.status(201).json({
            success: true,
            data: contact
        });
    } catch (error) {
        console.error('Error creating contact:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de l\'envoi du message'
        });
    }
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private (Admin only)
router.get('/', protect, authorize('superadmin', 'moderator', 'analyst'), async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: contacts,
            count: contacts.length
        });
    } catch (error) {
        console.error('Error fetching contacts:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des messages'
        });
    }
});

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('superadmin', 'moderator'), async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Message non trouvé'
            });
        }

        await contact.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Message supprimé avec succès'
        });
    } catch (error) {
        console.error('Error deleting contact:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la suppression du message'
        });
    }
});

// @desc    Reply to contact message
// @route   POST /api/contact/:id/reply
// @access  Private (Admin only)
router.post('/:id/reply', protect, authorize('superadmin', 'moderator', 'analyst'), async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: 'Le message de réponse est requis'
            });
        }

        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Message non trouvé'
            });
        }

        // Create email transporter
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST || 'smtp.gmail.com',
            port: process.env.EMAIL_PORT || 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Email options
        const mailOptions = {
            from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
            to: contact.email,
            subject: `Re: ${contact.subject || 'Votre message de contact'}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #007d90;">Mahdia Blue & Green</h2>
                    <p>Bonjour ${contact.name || contact.firstName},</p>
                    <p>${message.replace(/\n/g, '<br>')}</p>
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
        };

        // Send email
        await transporter.sendMail(mailOptions);

        // Update contact with reply info
        contact.repliedAt = new Date();
        contact.repliedBy = req.user._id;
        await contact.save();

        res.status(200).json({
            success: true,
            message: 'Réponse envoyée avec succès'
        });
    } catch (error) {
        console.error('Error sending reply:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de l\'envoi de la réponse'
        });
    }
});

module.exports = router;
