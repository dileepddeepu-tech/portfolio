import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPaperPlane, FaEnvelope, FaMapMarkerAlt, FaPhone, FaCheckCircle, FaExclamationCircle,
} from 'react-icons/fa';
import confetti from 'canvas-confetti';
import SectionTitle from './ui/SectionTitle';
import MagneticButton from './ui/MagneticButton';
import { personalInfo } from '../data/portfolioData';
import { sendContactEmail } from '../utils/emailjs';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isDemo, setIsDemo] = useState(false);

  const validate = () => {
    const temp = {};
    if (!formData.name.trim()) temp.name = 'Name is required';
    if (!formData.email.trim()) temp.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) temp.email = 'Invalid email address';
    if (!formData.subject.trim()) temp.subject = 'Subject is required';
    if (!formData.message.trim()) temp.message = 'Message is required';
    else if (formData.message.trim().length < 10) temp.message = 'Message must be at least 10 characters';
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await sendContactEmail(formData);
      setIsSuccess(true);
      setIsDemo(result.demo);
      setFormData({ name: '', email: '', subject: '', message: '' });
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#3B82F6', '#8B5CF6', '#06B6D4'] });
      setTimeout(() => { setIsSuccess(false); setIsDemo(false); }, 6000);
    } catch {
      setErrors({ form: 'Failed to send message. Please try again or email directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    { icon: FaEnvelope, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: 'text-accent-primary' },
    { icon: FaPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}`, color: 'text-accent-secondary' },
    { icon: FaMapMarkerAlt, label: 'Location', value: personalInfo.location, color: 'text-accent-cyan' },
  ];

  const socialIcons = personalInfo.socialLinks.filter((s) => s.name !== 'Email');

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Get In"
          highlight="Touch"
          subtitle="Have a project idea, internship opportunity, or just want to connect? I'd love to hear from you!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="p-8 rounded-2xl glassmorphism border border-light-border dark:border-dark-border">
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-6">Contact Information</h3>
              <div className="flex flex-col gap-5">
                {contactItems.map(({ icon: Icon, label, value, href, color }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl glassmorphism border border-light-border dark:border-dark-border flex items-center justify-center flex-shrink-0 ${color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-mono font-bold uppercase text-light-muted dark:text-dark-muted">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm font-semibold text-light-text dark:text-dark-text hover:text-accent-primary transition-colors">{value}</a>
                      ) : (
                        <p className="text-sm font-semibold text-light-text dark:text-dark-text">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-light-muted dark:text-dark-muted mb-4">Follow Me</p>
                <div className="flex gap-3">
                  {socialIcons.map(({ icon: Icon, url, name }) => (
                    <motion.a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.1 }}
                      aria-label={name}
                      className="p-3 rounded-xl glassmorphism border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-light-border dark:border-dark-border h-48 bg-slate-200 dark:bg-slate-800 relative">
              <iframe
                title="Google Map showing Sri Siddhartha Institute of Technology (SSIT), Tumkur"
                src="https://maps.google.com/maps?q=Sri%20Siddhartha%20Institute%20of%20Technology,%20Tumkur,%20Karnataka,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter grayscale-[15%] contrast-[105%] dark:invert-[90%] dark:hue-rotate-[180deg]"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 p-8 rounded-2xl glassmorphism border border-light-border dark:border-dark-border"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-sm font-semibold flex items-center gap-3"
                  >
                    <FaCheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span>
                      Message sent successfully!{isDemo && ' (Demo mode — configure EmailJS in .env to send real emails.)'}
                    </span>
                  </motion.div>
                )}
                {errors.form && (
                  <motion.div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 text-red-600 text-sm flex items-center gap-3">
                    <FaExclamationCircle className="w-5 h-5" />
                    {errors.form}
                  </motion.div>
                )}
              </AnimatePresence>

              {['name', 'email', 'subject'].map((field) => (
                <div key={field} className="flex flex-col gap-2">
                  <label htmlFor={field} className="text-sm font-bold text-light-text dark:text-dark-text capitalize">
                    {field === 'email' ? 'Email Address' : field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    id={field}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder={field === 'name' ? 'John Doe' : field === 'email' ? 'john@example.com' : 'Project Inquiry'}
                    className={`w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border ${
                      errors[field] ? 'border-red-500' : 'border-light-border dark:border-dark-border'
                    } focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary/30 text-sm transition-all text-light-text dark:text-dark-text`}
                  />
                  {errors[field] && <span className="text-xs font-semibold text-red-500">{errors[field]}</span>}
                </div>
              ))}

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-bold text-light-text dark:text-dark-text">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className={`w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border ${
                    errors.message ? 'border-red-500' : 'border-light-border dark:border-dark-border'
                  } focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary/30 text-sm transition-all text-light-text dark:text-dark-text resize-none`}
                />
                {errors.message && <span className="text-xs font-semibold text-red-500">{errors.message}</span>}
              </div>

              <MagneticButton
                type="submit"
                variant="primary"
                className="w-full mt-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>Send Message <FaPaperPlane className="w-3.5 h-3.5" /></>
                )}
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
