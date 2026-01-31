import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaHeart } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/images/logo.png';


const Footer = () => {
  const { isDark } = useTheme();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaGithub size={18} />, url: 'https://github.com/ZisanUlHaque', label: 'GitHub' },
    { icon: <FaLinkedin size={18} />, url: 'https://www.linkedin.com/in/zisan-ul-haque/', label: 'LinkedIn' },
    { icon: <FaTwitter size={18} />, url: 'https://twitter.com/yourusername', label: 'Twitter' },
  ];

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Dynamic styles based on theme
  const footerBg = isDark ? 'bg-slate-900 border-slate-800' : 'bg-gray-100 border-gray-200';
  const textPrimary = isDark ? 'text-white' : 'text-gray-900';
  const textSecondary = isDark ? 'text-gray-400' : 'text-gray-600';
  const socialBg = isDark ? 'bg-slate-800 border-slate-700' : 'bg-gray-200 border-gray-300';
  const socialText = isDark ? 'text-gray-400' : 'text-gray-600';

  return (
    <footer className={`border-t transition-colors duration-300 ${footerBg}`}>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand Section */}
          <div>
            <img src={logo} alt="Logo" className="h-18 w-18"/>
            <p className={`leading-relaxed ${textSecondary}`}>
              Building digital experiences with passion and precision.
              Let's create something amazing together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-semibold mb-4 ${textPrimary}`}>Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`hover:text-cyan-500 transition-colors duration-300 ${textSecondary}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className={`font-semibold mb-4 ${textPrimary}`}>Follow Me</h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center
                    border transition-all duration-300
                    hover:bg-cyan-500 hover:text-white hover:border-cyan-500
                    ${socialBg} ${socialText}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            
            {/* Contact Info */}
            <div className="mt-6 space-y-2">
              <p className={`text-sm ${textSecondary}`}>
                📧 zisanpub@gmail.com
              </p>
              <p className={`text-sm ${textSecondary}`}>
                📱 +880 1234-567890
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t pt-8 ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className={`text-sm text-center md:text-left ${textSecondary}`}>
              © {currentYear} <span className="text-cyan-500 font-medium">Zisan</span>. All rights reserved.
            </p>
            
            {/* Made with love */}
            <p className={`text-sm flex items-center gap-1 ${textSecondary}`}>
              Made with{' '}
              
              {' '}using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;