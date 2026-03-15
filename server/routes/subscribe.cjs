'use strict'

const express = require('express')
const nodemailer = require('nodemailer')
const { emailTranslations, buildSubscriberEmail, buildNotificationEmail } = require('../emails/templates.cjs')

const router = express.Router()

// Validate email format (basic check)
function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

router.post('/', async (req, res) => {
  try {
    const { email, language } = req.body

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Email inválido' })
    }

    const lang = ['es', 'en', 'fr'].includes(language) ? language : 'es'
    const t = emailTranslations[lang]

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    // Notification to portfolio owner
    await transporter.sendMail({
      from: `"Robenson Portfolio" <${process.env.GMAIL_USER}>`,
      to: 'robenson.louissaint.dev@gmail.com',
      subject: `🎉 Nuevo suscriptor: ${email}`,
      html: buildNotificationEmail(email, lang),
    })

    // Confirmation to subscriber
    await transporter.sendMail({
      from: `"Robenson Louissaint" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: t.subject,
      html: buildSubscriberEmail(t, email),
    })

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Error sending email:', error)
    return res.status(500).json({ error: 'Error al enviar el email' })
  }
})

module.exports = router
