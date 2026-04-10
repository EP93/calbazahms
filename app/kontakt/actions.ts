'use server';

import { Resend } from 'resend';
import { z } from 'zod';

// Form schema for type safety and validation
const contactFormSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().email(),
  phone: z.string().trim().min(6),
  subject: z.string().trim().min(3),
  message: z.string().trim().min(10),
});

// Type for the contact form data
type ContactFormData = z.infer<typeof contactFormSchema>;

const CONTACT_FORM_TO_EMAIL = 'leon.calbaza@calbaza-hms.de';
const CONTACT_FORM_FROM_EMAIL = 'Calbaza HMS <info@calbaza-hms.de>';
const IMPRINT_LINES = [
  'Calbaza Hausmeisterservice',
  'Inhaber: Leon Calbaza',
  'Spitalgasse 5',
  '79206 Breisach am Rhein',
  'Deutschland',
  'Telefon: +49 176 62738229',
  'E-Mail: leon.calbaza@calbaza-hms.de',
];
const IMPRINT_HTML = `
  <p style="margin:0;"><strong>Calbaza Hausmeisterservice</strong></p>
  <p style="margin:0;">Inhaber: Leon Calbaza</p>
  <p style="margin:0;">Spitalgasse 5</p>
  <p style="margin:0;">79206 Breisach am Rhein</p>
  <p style="margin:0;">Deutschland</p>
  <p style="margin:0;">Telefon: +49 176 62738229</p>
  <p style="margin:0;">E-Mail: leon.calbaza@calbaza-hms.de</p>
`;

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getResendClient() {
  const resendApiKey = process.env.resend;

  if (!resendApiKey) {
    throw new Error('Missing Resend API key in env var "resend"');
  }

  return new Resend(resendApiKey);
}

/**
 * Server action to send contact email using Resend
 * 
 * @param formData Data from the contact form
 * @returns Promise that resolves when email is sent
 */
export async function sendContactEmail(formData: ContactFormData) {
  // Validate the form data
  const validatedData = contactFormSchema.parse(formData);
  const resend = getResendClient();
  const escapedMessage = escapeHtml(validatedData.message).replaceAll('\n', '<br />');
  const imprintText = IMPRINT_LINES.join('\n');
  
  try {
    const [notificationResult, confirmationResult] = await Promise.all([
      resend.emails.send({
        from: CONTACT_FORM_FROM_EMAIL,
        to: CONTACT_FORM_TO_EMAIL,
        replyTo: validatedData.email,
        subject: `Neue Kontaktanfrage: ${validatedData.subject}`,
        text: [
          'Neue Kontaktanfrage über die Website',
          '',
          `Name: ${validatedData.name}`,
          `E-Mail: ${validatedData.email}`,
          `Telefon: ${validatedData.phone}`,
          `Betreff: ${validatedData.subject}`,
          '',
          'Nachricht:',
          validatedData.message,
          '',
          'Impressum:',
          imprintText,
        ].join('\n'),
        html: `
          <h1>Neue Kontaktanfrage über die Website</h1>
          <p><strong>Name:</strong> ${escapeHtml(validatedData.name)}</p>
          <p><strong>E-Mail:</strong> ${escapeHtml(validatedData.email)}</p>
          <p><strong>Telefon:</strong> ${escapeHtml(validatedData.phone)}</p>
          <p><strong>Betreff:</strong> ${escapeHtml(validatedData.subject)}</p>
          <p><strong>Nachricht:</strong></p>
          <p>${escapedMessage}</p>
          <hr />
          <h2>Impressum</h2>
          ${IMPRINT_HTML}
        `,
      }),
      resend.emails.send({
        from: CONTACT_FORM_FROM_EMAIL,
        to: validatedData.email,
        replyTo: CONTACT_FORM_TO_EMAIL,
        subject: 'Ihre Anfrage wurde erfolgreich versendet',
        text: [
          `Hallo ${validatedData.name},`,
          '',
          'vielen Dank für Ihre Nachricht an Calbaza Hausmeisterservice.',
          'Ihre Anfrage ist erfolgreich bei uns eingegangen.',
          'Wir melden uns schnellstmöglich bei Ihnen zurück.',
          '',
          'Mit freundlichen Grüßen',
          'Calbaza Hausmeisterservice',
          '',
          'Impressum:',
          imprintText,
        ].join('\n'),
        html: `
          <p>Hallo ${escapeHtml(validatedData.name)},</p>
          <p>vielen Dank für Ihre Nachricht an Calbaza Hausmeisterservice.</p>
          <p>Ihre Anfrage ist erfolgreich bei uns eingegangen. Wir melden uns schnellstmöglich bei Ihnen zurück.</p>
          <p>Mit freundlichen Grüßen<br />Calbaza Hausmeisterservice</p>
          <hr />
          <h2>Impressum</h2>
          ${IMPRINT_HTML}
        `,
      }),
    ]);

    if (notificationResult.error) {
      throw new Error(notificationResult.error.message);
    }

    if (confirmationResult.error) {
      throw new Error(confirmationResult.error.message);
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error sending contact email:', error);
    throw new Error('Failed to send contact email');
  }
}
