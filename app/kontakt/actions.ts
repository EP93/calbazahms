'use server';

import { z } from 'zod';

// Form schema for type safety and validation
const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  subject: z.string().min(3),
  message: z.string().min(10),
});

// Type for the contact form data
type ContactFormData = z.infer<typeof contactFormSchema>;

/**
 * Server action to send contact email using Resend
 * 
 * @param formData Data from the contact form
 * @returns Promise that resolves when email is sent
 */
export async function sendContactEmail(formData: ContactFormData) {
  // Validate the form data
  const validatedData = contactFormSchema.parse(formData);
  
  // This is a placeholder function for now
  // In a real implementation, you would use Resend API to send emails
  
  try {
    // Log the form data for debugging purposes
    console.log('Contact form submission:', validatedData);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    /* 
    // Uncomment and complete this code when setting up Resend
    
    // Import the Resend SDK
    // import { Resend } from 'resend';
    
    // Initialize Resend with your API key
    // const resend = new Resend(process.env.RESEND_API_KEY);
    
    // Send notification email to the website owner
    // await resend.emails.send({
    //   from: 'kontaktformular@calbazahms.de',
    //   to: 'info@calbazahms.de', // Website owner's email
    //   subject: `Neue Kontaktanfrage: ${validatedData.subject}`,
    //   html: `
    //     <h1>Neue Kontaktanfrage über die Website</h1>
    //     <p><strong>Name:</strong> ${validatedData.name}</p>
    //     <p><strong>E-Mail:</strong> ${validatedData.email}</p>
    //     <p><strong>Telefon:</strong> ${validatedData.phone}</p>
    //     <p><strong>Betreff:</strong> ${validatedData.subject}</p>
    //     <p><strong>Nachricht:</strong></p>
    //     <p>${validatedData.message.replace(/\n/g, '<br>')}</p>
    //   `,
    // });
    
    // Send confirmation email to the user
    // await resend.emails.send({
    //   from: 'info@calbazahms.de',
    //   to: validatedData.email,
    //   subject: 'Bestätigung Ihrer Anfrage - Calbaza Hausmeisterservice',
    //   html: `
    //     <h1>Vielen Dank für Ihre Anfrage!</h1>
    //     <p>Hallo ${validatedData.name},</p>
    //     <p>wir haben Ihre Anfrage erhalten und werden uns in Kürze mit Ihnen in Verbindung setzen.</p>
    //     <p>Hier eine Zusammenfassung Ihrer Nachricht:</p>
    //     <p><strong>Betreff:</strong> ${validatedData.subject}</p>
    //     <p><strong>Nachricht:</strong></p>
    //     <p>${validatedData.message.replace(/\n/g, '<br>')}</p>
    //     <p>Mit freundlichen Grüßen,</p>
    //     <p>Ihr Calbaza Hausmeisterservice Team</p>
    //   `,
    // });
    */
    
    return { success: true };
  } catch (error) {
    console.error('Error sending contact email:', error);
    throw new Error('Failed to send contact email');
  }
}