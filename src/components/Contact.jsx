import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { 
  FaEnvelope, FaPhone, FaWhatsapp, FaMapMarkerAlt, 
  FaPaperPlane, FaCheckCircle, FaExclamationCircle 
} from 'react-icons/fa';
import { ImSpinner2 } from 'react-icons/im';

const Contact = () => {
  const formRef = useRef();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
    message: ''
  });

  const contactInfo = [
    { icon: <FaEnvelope />, title: 'Email', value: 'zisanpub@gmail.com', link: 'mailto:your.email@example.com' },
    { icon: <FaPhone />, title: 'Phone', value: '+880 1787015**1', link: 'tel:+8801234567890' },
    { icon: <FaWhatsapp />, title: 'WhatsApp', value: '+880 17870***81', link: 'https://wa.me/8801234567890' },
    { icon: <FaMapMarkerAlt />, title: 'Location', value: 'Bangladesh', link: null }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false, message: '' });

    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formRef.current,
        'YOUR_PUBLIC_KEY'
      );

      setStatus({
        loading: false,
        success: true,
        error: false,
        message: 'Message sent successfully!'
      });
      setFormData({ from_name: '', from_email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Failed to send message. Please try again.'
      });
    }

    setTimeout(() => {
      setStatus({ loading: false, success: false, error: false, message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 px-4" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="section-title"
        >
          Contact <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-theme mb-6">Get In Touch</h3>
            <p className="text-theme-secondary mb-8">
              I'm currently available for freelance work and full-time positions.
              Feel free to reach out!
            </p>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl bg-light-200 dark:bg-dark-100 text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-theme-secondary text-sm">{info.title}</h4>
                    {info.link ? (
                      <a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="text-theme hover:text-cyan-500 transition-colors font-medium"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-theme font-medium">{info.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="card p-6 md:p-8"
          >
            <h3 className="text-2xl font-bold text-theme mb-6">Send Message</h3>

            {/* Status Messages */}
            {status.success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-green-100 dark:bg-green-500/20 border border-green-500 rounded-lg flex items-center gap-3 text-green-700 dark:text-green-400"
              >
                <FaCheckCircle />
                {status.message}
              </motion.div>
            )}

            {status.error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-100 dark:bg-red-500/20 border border-red-500 rounded-lg flex items-center gap-3 text-red-700 dark:text-red-400"
              >
                <FaExclamationCircle />
                {status.message}
              </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="from_name" className="block text-theme-secondary mb-2 text-sm">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="from_name"
                    name="from_name"
                    value={formData.from_name}
                    onChange={handleChange}
                    required
                    disabled={status.loading}
                    className="input-theme"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="from_email" className="block text-theme-secondary mb-2 text-sm">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="from_email"
                    name="from_email"
                    value={formData.from_email}
                    onChange={handleChange}
                    required
                    disabled={status.loading}
                    className="input-theme"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-theme-secondary mb-2 text-sm">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  disabled={status.loading}
                  className="input-theme"
                  placeholder="Project Discussion"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-theme-secondary mb-2 text-sm">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={status.loading}
                  rows="5"
                  className="input-theme resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <motion.button
                type="submit"
                disabled={status.loading}
                whileHover={{ scale: status.loading ? 1 : 1.02 }}
                whileTap={{ scale: status.loading ? 1 : 0.98 }}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {status.loading ? (
                  <>
                    <ImSpinner2 className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;