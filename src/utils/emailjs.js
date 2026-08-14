import emailjs from '@emailjs/browser';

/**
 * EmailJS configuration — replace with your credentials from https://www.emailjs.com/
 * Create a .env file with:
 *   VITE_EMAILJS_SERVICE_ID=your_service_id
 *   VITE_EMAILJS_TEMPLATE_ID=your_template_id
 *   VITE_EMAILJS_PUBLIC_KEY=your_public_key
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

export const sendContactEmail = async (formData) => {
  if (
    SERVICE_ID === 'YOUR_SERVICE_ID' ||
    TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
    PUBLIC_KEY === 'YOUR_PUBLIC_KEY'
  ) {
    // Demo mode when EmailJS is not configured
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return { success: true, demo: true };
  }

  emailjs.init(PUBLIC_KEY);
  const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    from_name: formData.name,
    from_email: formData.email,
    subject: formData.subject,
    message: formData.message,
  });

  return { success: response.status === 200, demo: false };
};
