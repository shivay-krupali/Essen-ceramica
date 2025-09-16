import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaShippingFast,
  FaStore,
} from 'react-icons/fa';
import { Link } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const contactDetails = [
  {
    icon: <FaMapMarkerAlt className="text-2xl sm:text-3xl text-purple-600" />,
    title: 'Corporate Office',
    description: `Essen Ceramica\n8-A, National Highway, Sartanpar Road,\nAt. Makansar, Morbi - 363642, Gujarat, India`,
  },
  {
    icon: <FaPhoneAlt className="text-2xl sm:text-3xl text-purple-600" />,
    title: 'Phone',
    description: '+91 95123 80072',
  },
  {
    icon: <FaEnvelope className="text-2xl sm:text-3xl text-purple-600" />,
    title: 'Email',
    description: 'info@essenglobalceramica.com',
  },
  {
    icon: <FaPhoneAlt className="text-2xl sm:text-3xl text-purple-600" />,
    title: 'Toll-Free',
    description: '1800 123 2124',
  },
  {
    icon: <FaShippingFast className="text-2xl sm:text-3xl text-purple-600" />,
    title: 'Export Inquiries',
    description: `Phone: +91 97123 84000\nEmail: export@essenglobalceramica.com`,
  },
  {
    icon: <FaStore className="text-2xl sm:text-3xl text-purple-600" />,
    title: 'Visit Our Showroom',
    description:
      'Experience the elegance of our tiles firsthand and explore our collections with expert guidance.',
  },
];

const socialLinks = [
  { icon: <FaFacebookF />, name: 'Facebook' },
  { icon: <FaInstagram />, name: 'Instagram' },
  { icon: <FaLinkedinIn />, name: 'LinkedIn' },
];

const Contact = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <section className="bg-white text-gray-800 px-4 py-16 sm:px-6 lg:px-12">
      {/* Globe Icon */}
      <motion.div
        className="flex justify-center mb-6"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
      >
        <motion.div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
        >
          <FaGlobe size={32} />
        </motion.div>
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-purple-700 mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Connect With Essen Ceramica
      </motion.h1>

      {/* Description */}
      <motion.p
        className="text-center text-sm sm:text-base text-gray-600 mb-10 max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Whether you're an architect, builder, homeowner, or global buyer, we're
        here to support your journey. Reach out and let’s build something
        timeless together.
      </motion.p>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {contactDetails.map((item, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-2xl p-5 sm:p-6 shadow-md flex gap-4 items-start border border-purple-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15, type: 'spring' }}
          >
            <motion.div
              className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center shadow-md"
              whileHover={{ scale: 1.2, rotate: [0, 5, -5, 0] }}
              transition={{ type: 'spring', stiffness: 300, damping: 10 }}
            >
              {item.icon}
            </motion.div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-purple-700 mb-1 tracking-wide">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 whitespace-pre-line leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Social Section */}
      <motion.div
        className="text-center mt-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="flex items-center justify-center mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 120 }}
        >
          <motion.div
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-400 text-white flex items-center justify-center shadow-md"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          >
            <Link size={22} />
          </motion.div>
        </motion.div>

        <h2 className="text-xl sm:text-2xl font-bold text-purple-700 mb-2">
          Stay Connected
        </h2>
        <p className="text-gray-600 text-sm sm:text-base mb-4">
          Follow us for inspiration, tile trends, and industry updates.
        </p>

        <div className="flex justify-center gap-4">
          {socialLinks.map((social, i) => (
            <motion.a
              key={i}
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white transition-all text-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Final Message */}
      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-purple-700 mb-4">
          Let's Create Inspiring Spaces Together
        </h2>
        <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
          At Essen Ceramica, the perfect tiles are just the beginning. Let us
          help you craft extraordinary interiors that reflect your style and
          elevate your vision.
        </p>
      </motion.div>
    </section>
  );
};

export default Contact;
