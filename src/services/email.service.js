const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Envoie une convocation par email au candidat
 */
const envoyerConvocation = async (candidat, centre, convocation) => {
  const date = new Date(convocation.date_epreuve).toLocaleDateString('fr-FR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 8px; padding: 30px;">
      <h2 style="color: #2563eb;">📋 Convocation aux Épreuves de Sélection</h2>
      <p>Bonjour <strong>${candidat.prenom} ${candidat.nom}</strong>,</p>
      <p>Suite à l'analyse de votre candidature, nous avons le plaisir de vous convoquer aux épreuves de sélection.</p>
      
      <div style="background: #f0f4ff; border-radius: 6px; padding: 20px; margin: 20px 0;">
        <h3 style="margin: 0 0 10px; color: #1e40af;">📅 Détails de la convocation</h3>
        <p><strong>Date :</strong> ${date}</p>
        <p><strong>Heure :</strong> ${convocation.heure_debut}</p>
        <p><strong>Centre :</strong> ${centre.nom}</p>
        <p><strong>Adresse :</strong> ${centre.adresse}, ${centre.ville} (${centre.code_postal})</p>
        ${centre.accessible_pmr ? '<p>♿ <em>Ce centre est accessible aux personnes à mobilité réduite (PMR)</em></p>' : ''}
      </div>

      <div style="background: #fff7ed; border-radius: 6px; padding: 15px; margin: 15px 0;">
        <h3 style="margin: 0 0 8px; color: #c2410c;">📝 Programme des épreuves</h3>
        <p><strong>1. Épreuve Orale</strong> — Entretien en présentiel (posture, communication, compétences)</p>
        <p><strong>2. Épreuve Écrite</strong> — Test de français / orthographe (dictée ou exercice écrit)</p>
      </div>

      <p>Merci de vous présenter <strong>15 minutes avant l'heure indiquée</strong> avec une pièce d'identité valide.</p>
      <p style="color: #6b7280;">Cordialement,<br/>Le Service des Ressources Humaines</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Recrutement" <${process.env.EMAIL_FROM}>`,
    to: candidat.email,
    subject: `🎉 Convocation aux épreuves — ${date}`,
    html: htmlContent,
  });

  console.log(`📧 Email de convocation envoyé à ${candidat.email}`);
};

module.exports = { envoyerConvocation };
