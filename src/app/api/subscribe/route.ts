import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

type Lang = 'es' | 'en' | 'fr'

const PORTFOLIO_URL = 'https://robenson-portlight.vercel.app'
const GITHUB_URL = 'https://github.com/Robensonl'
const LINKEDIN_URL = 'https://www.linkedin.com/in/robensonlouissaint/'

const emailTranslations: Record<Lang, {
  subject: string
  welcome: string
  greeting: string
  thankYou: string
  whatYouGet: string
  bulletProjects: string
  bulletArticles: string
  bulletSecurity: string
  visitPortfolio: string
  visitPortfolioBtn: string
  connectWith: string
  signature: string
  role: string
  disclaimer: string
}> = {
  es: {
    subject: '¡Bienvenido a mi Portfolio! 🚀',
    welcome: '¡Bienvenido!',
    greeting: '¡Hola! Muchas gracias por suscribirte.',
    thankYou: 'Me alegra que te interese mi trabajo. A partir de ahora recibirás actualizaciones cada vez que publique contenido nuevo.',
    whatYouGet: '¿Qué recibirás?',
    bulletProjects: 'Nuevos proyectos de desarrollo full-stack',
    bulletArticles: 'Artículos sobre mejores prácticas y tecnología',
    bulletSecurity: 'Recursos sobre ciberseguridad y desarrollo seguro',
    visitPortfolio: 'Mientras tanto, te invito a explorar mi portfolio para descubrir mis proyectos y artículos más recientes:',
    visitPortfolioBtn: 'Visitar mi Portfolio',
    connectWith: 'Conecta conmigo',
    signature: 'Robenson Louissaint',
    role: 'Ingeniero en Informática | Ciberseguridad',
    disclaimer: 'Si no te suscribiste, puedes ignorar este email. Para cancelar tu suscripción, <a href="mailto:robenson.louissaint.dev@gmail.com?subject=Cancelar%20suscripción&body=Hola,%20deseo%20cancelar%20mi%20suscripción.%20Mi%20email%20es:%20{email}" style="color: #0d9488; text-decoration: underline;">haz clic aquí</a>.',
  },
  en: {
    subject: 'Welcome to my Portfolio! 🚀',
    welcome: 'Welcome!',
    greeting: 'Hi! Thank you so much for subscribing.',
    thankYou: "I'm glad you're interested in my work. From now on, you'll receive updates every time I publish new content.",
    whatYouGet: "What you'll receive:",
    bulletProjects: 'New full-stack development projects',
    bulletArticles: 'Articles about best practices and technology',
    bulletSecurity: 'Resources on cybersecurity and secure development',
    visitPortfolio: 'In the meantime, I invite you to explore my portfolio to check out my latest projects and articles:',
    visitPortfolioBtn: 'Visit my Portfolio',
    connectWith: 'Connect with me',
    signature: 'Robenson Louissaint',
    role: 'Computer Engineer | Cybersecurity',
    disclaimer: "If you didn't subscribe, you can safely ignore this email. To unsubscribe, <a href=\"mailto:robenson.louissaint.dev@gmail.com?subject=Unsubscribe&body=Hello,%20I%20would%20like%20to%20unsubscribe.%20My%20email%20is:%20{email}\" style=\"color: #0d9488; text-decoration: underline;\">click here</a>.",
  },
  fr: {
    subject: 'Bienvenue sur mon Portfolio ! 🚀',
    welcome: 'Bienvenue !',
    greeting: 'Bonjour ! Merci beaucoup de vous être abonné.',
    thankYou: "Je suis ravi que mon travail vous intéresse. Désormais, vous recevrez des mises à jour chaque fois que je publierai du nouveau contenu.",
    whatYouGet: 'Ce que vous recevrez :',
    bulletProjects: 'Nouveaux projets de développement full-stack',
    bulletArticles: 'Articles sur les bonnes pratiques et la technologie',
    bulletSecurity: 'Ressources sur la cybersécurité et le développement sécurisé',
    visitPortfolio: 'En attendant, je vous invite à explorer mon portfolio pour découvrir mes projets et articles les plus récents :',
    visitPortfolioBtn: 'Visiter mon Portfolio',
    connectWith: 'Connectez-vous avec moi',
    signature: 'Robenson Louissaint',
    role: 'Ingénieur en Informatique | Cybersécurité',
    disclaimer: "Si vous ne vous êtes pas abonné, vous pouvez ignorer cet email. Pour vous désabonner, <a href=\"mailto:robenson.louissaint.dev@gmail.com?subject=Désabonnement&body=Bonjour,%20je%20souhaite%20me%20désabonner.%20Mon%20email%20est:%20{email}\" style=\"color: #0d9488; text-decoration: underline;\">cliquez ici</a>.",
  },
}

function buildSubscriberEmail(t: typeof emailTranslations['es'], subscriberEmail: string) {
  const disclaimer = t.disclaimer.replace(/{email}/g, subscriberEmail)
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #0d9488, #0f766e); padding: 40px 30px; border-radius: 12px 12px 0 0; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">
          ${t.welcome} 🚀
        </h1>
      </div>

      <!-- Body -->
      <div style="padding: 35px 30px; border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;">
        <p style="color: #1e293b; font-size: 16px; line-height: 1.7; margin: 0 0 16px;">
          ${t.greeting}
        </p>
        <p style="color: #475569; font-size: 15px; line-height: 1.7; margin: 0 0 24px;">
          ${t.thankYou}
        </p>

        <!-- What you'll receive -->
        <div style="background: #f0fdfa; border-left: 4px solid #14b8a6; padding: 20px; border-radius: 0 8px 8px 0; margin: 0 0 24px;">
          <p style="color: #0f766e; font-size: 14px; font-weight: 700; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.5px;">
            ${t.whatYouGet}
          </p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 6px 0; color: #334155; font-size: 14px; line-height: 1.5;">
                🛠️ ${t.bulletProjects}
              </td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #334155; font-size: 14px; line-height: 1.5;">
                📝 ${t.bulletArticles}
              </td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #334155; font-size: 14px; line-height: 1.5;">
                🔐 ${t.bulletSecurity}
              </td>
            </tr>
          </table>
        </div>

        <!-- Visit Portfolio -->
        <p style="color: #475569; font-size: 15px; line-height: 1.7; margin: 0 0 20px;">
          ${t.visitPortfolio}
        </p>
        <div style="text-align: center; margin: 0 0 30px;">
          <a href="${PORTFOLIO_URL}" target="_blank" style="display: inline-block; background: linear-gradient(135deg, #0d9488, #0f766e); color: white; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; letter-spacing: 0.3px;">
            ${t.visitPortfolioBtn} →
          </a>
        </div>

        <!-- Divider -->
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;" />

        <!-- Signature -->
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="vertical-align: top; padding-right: 16px; width: 60px;">
              <div style="width: 56px; height: 56px; background: linear-gradient(135deg, #0d9488, #0f766e); border-radius: 50%; text-align: center; line-height: 56px; color: white; font-size: 22px; font-weight: 700;">
                RL
              </div>
            </td>
            <td style="vertical-align: top;">
              <p style="margin: 0; color: #1e293b; font-size: 16px; font-weight: 700;">
                ${t.signature}
              </p>
              <p style="margin: 2px 0 10px; color: #64748b; font-size: 13px;">
                ${t.role}
              </p>
              <!-- Social Links -->
              <p style="margin: 0; font-size: 13px;">
                <span style="color: #64748b;">${t.connectWith}:</span>&nbsp;&nbsp;
                <a href="${GITHUB_URL}" target="_blank" style="color: #0d9488; text-decoration: none; font-weight: 600;">GitHub</a>
                &nbsp;·&nbsp;
                <a href="${LINKEDIN_URL}" target="_blank" style="color: #0d9488; text-decoration: none; font-weight: 600;">LinkedIn</a>
                &nbsp;·&nbsp;
                <a href="${PORTFOLIO_URL}" target="_blank" style="color: #0d9488; text-decoration: none; font-weight: 600;">Portfolio</a>
              </p>
            </td>
          </tr>
        </table>
      </div>

      <!-- Footer -->
      <div style="background: #f8fafc; padding: 20px 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; border-top: none; text-align: center;">
        <p style="color: #94a3b8; font-size: 12px; margin: 0;">
          ${disclaimer}
        </p>
      </div>
    </div>
  `
}

function buildNotificationEmail(subscriberEmail: string, lang: string) {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #0d9488, #14b8a6); padding: 30px; border-radius: 12px 12px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 24px;">🎉 Nuevo Suscriptor</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Alguien se suscribió a tu portfolio</p>
      </div>
      <div style="background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0; border-radius: 0 0 12px 12px;">
        <p style="color: #334155; font-size: 16px; margin: 0 0 12px;">
          <strong>Email del suscriptor:</strong>
        </p>
        <p style="background: white; padding: 14px 18px; border-radius: 8px; border: 1px solid #e2e8f0; color: #0d9488; font-size: 18px; font-weight: bold; margin: 0 0 16px;">
          📧 ${subscriberEmail}
        </p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
          <tr>
            <td style="color: #64748b; font-size: 14px; padding: 4px 0;">📅 Fecha: ${new Date().toLocaleString('es-CL', { timeZone: 'America/Santiago' })}</td>
          </tr>
          <tr>
            <td style="color: #64748b; font-size: 14px; padding: 4px 0;">🌐 Idioma: ${lang === 'es' ? 'Español' : lang === 'en' ? 'English' : 'Français'}</td>
          </tr>
        </table>
      </div>
    </div>
  `
}

export async function POST(request: Request) {
  try {
    const { email, language } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 },
      )
    }

    const lang: Lang = ['es', 'en', 'fr'].includes(language) ? language : 'es'
    const t = emailTranslations[lang]

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    // Notification email to you
    await transporter.sendMail({
      from: `"Robenson Portfolio" <${process.env.GMAIL_USER}>`,
      to: 'robenson.louissaint.dev@gmail.com',
      subject: `🎉 Nuevo suscriptor: ${email}`,
      html: buildNotificationEmail(email, lang),
    })

    // Professional confirmation email to the subscriber
    await transporter.sendMail({
      from: `"Robenson Louissaint" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: t.subject,
      html: buildSubscriberEmail(t, email),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Error al enviar el email' },
      { status: 500 },
    )
  }
}
