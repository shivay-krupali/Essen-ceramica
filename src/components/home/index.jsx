import { motion } from 'framer-motion';
import {
  Star,
  Globe,
  PhoneCall,
  GalleryHorizontalEnd,
  Layers,
  Hammer,
  PackageCheck,
  ShieldCheck,
  Truck,
  Headset,
  Lightbulb,
  Handshake,
} from 'lucide-react';

import Porcelain from '../../assets/porcelain.jpeg';
import Wall from '../../assets/wall-tiles.jpeg';
import Designer from '../../assets/designer-tiles.jpeg';
import EssenVideo from '../../assets/videos/ESSEN_CERAMICA.mp4';
import { useNavigate } from 'react-router-dom';

const reasons = [
  {
    icon: <Star className="text-green-500 text-3xl" />,
    title: 'Exceptional Tile Quality Guaranteed',
    text: 'We source only the finest ceramic and porcelain tiles, offering durability, precision, and exquisite design that exceeds international quality standards.',
  },
  {
    icon: <Globe className="text-yellow-400 text-3xl" />,
    title: 'Tailored Export Solutions Delivered',
    text: 'Every project is unique — and so are our solutions. From customized sizing and finishes to expert export logistics, we adapt to your specific vision and requirements.',
  },
  {
    icon: <PhoneCall className="text-green-600 text-3xl" />,
    title: 'Customer-Focused Approach Always',
    text: 'Our client-first philosophy ensures seamless collaboration, clear communication, and satisfaction at every step of the journey.',
  },
];

const collections = [
  {
    title: 'Porcelain Slabs',
    description:
      'Large-format elegance designed to elevate both residential and commercial spaces.',
    img: Porcelain,
    icon: Layers,
  },
  {
    title: 'Wall Tiles',
    description:
      'Redefine interiors with stunning designs, textures, and finishes that speak sophistication.',
    img: Wall,
    icon: GalleryHorizontalEnd,
  },
  {
    title: 'Subway & Designer Tiles',
    description:
      'Timeless classics and contemporary patterns for kitchens, bathrooms, and statement walls.',
    img: Designer,
    icon: Hammer,
  },
];

const commitments = [
  {
    title: 'Rigorous Testing & Precision Manufacturing',
    icon: ShieldCheck,
    color: 'bg-green-600',
  },
  {
    title: 'Secure, International-Standard Packaging',
    icon: PackageCheck,
    color: 'bg-blue-600',
  },
  {
    title: 'Timely & Hassle-Free Global Delivery',
    icon: Truck,
    color: 'bg-yellow-600',
  },
  {
    title: 'Dedicated Support at Every Stage',
    icon: Headset,
    color: 'bg-purple-600',
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-gray-50 overflow-hidden">
      {/* Video section */}
      <div className="relative w-full h-[100dvh] overflow-hidden bg-black">
        <video
          className="absolute top-0 left-0 w-full h-full object-fill sm:object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={EssenVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Hero Section */}
      <motion.section
        className="relative text-center py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-100 max-w-[1920px] mx-auto overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Glowing Icon Background */}
        <motion.div
          className="absolute top-8 left-1/2 -translate-x-1/2 w-32 sm:w-40 h-32 sm:h-40 bg-green-300/20 rounded-full blur-2xl z-0"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 1, 0.6],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Icon with Bounce Effect */}
        <motion.div
          className="relative z-10 flex justify-center items-center mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        >
          <motion.div
            className="w-16 sm:w-20 h-16 sm:h-20 bg-green-400 text-white flex items-center justify-center rounded-full shadow-xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
          >
            <Handshake size={36} className="sm:size-10" />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 relative z-10 leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.2,
            type: 'spring',
            stiffness: 100,
          }}
        >
          Welcome to Essen Ceramica
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 relative z-10 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.6,
            delay: 0.3,
            type: 'spring',
            stiffness: 100,
          }}
        >
          Crafting Spaces with Excellence and Elegance
        </motion.p>

        {/* Description */}
        <motion.p
          className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-gray-700 relative z-10 leading-relaxed px-2"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
            type: 'spring',
            stiffness: 100,
          }}
        >
          At <span className="font-semibold text-gray-800">Essen Ceramica</span>
          , we are more than just a tile manufacturing company — we are curators
          of timeless elegance and innovation. With a global footprint and a
          reputation for delivering premium large-format porcelain slabs, we
          transform ordinary spaces into extraordinary experiences.
        </motion.p>
      </motion.section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-700 mb-12 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Why Choose Essen Ceramica?
          </motion.h2>

          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 animate-bounce">{reason.icon}</div>
                <h4 className="text-lg sm:text-xl font-semibold text-purple-700 mb-2">
                  {reason.title}
                </h4>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {reason.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Collections */}
      <motion.section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-100 max-w-[1920px] mx-auto">
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-12 text-gray-800 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Discover Our Signature Collections
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {collections.map((col, i) => {
            const Icon = col.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition duration-300 flex flex-col"
              >
                <img
                  src={col.img}
                  alt={col.title}
                  className="w-full h-52 sm:h-60 md:h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="p-6 flex-1 flex flex-col items-center text-center">
                  <Icon className="w-7 h-7 text-indigo-500 mb-3" />
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
                    {col.title}
                  </h4>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {col.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Commitment Section */}
      <motion.section
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white text-center max-w-[1920px] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-12 leading-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Commitment: Quality Without Compromise
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {commitments.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col items-center text-center transition duration-300 ease-in-out hover:scale-[1.05]"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.2,
                  type: 'spring',
                  bounce: 0.3,
                }}
                viewport={{ once: true }}
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.15 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  className={`w-14 h-14 sm:w-16 sm:h-16 mb-5 rounded-full flex items-center justify-center ${item.color} shadow-lg`}
                >
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </motion.div>

                <p className="text-gray-800 text-sm sm:text-base font-medium leading-snug">
                  {item.title}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Innovation */}
      <motion.section
        className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-100 text-center max-w-[1920px] mx-auto overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        {/* Glowing Icon Background */}
        <motion.div
          className="absolute top-10 left-1/2 -translate-x-1/2 w-32 sm:w-40 h-32 sm:h-40 bg-yellow-300/20 rounded-full blur-2xl z-0"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 1, 0.6],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Icon with Bounce Effect */}
        <motion.div
          className="relative z-10 flex items-center justify-center mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        >
          <motion.div
            className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-yellow-400 text-white flex items-center justify-center shadow-xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
          >
            <Lightbulb className="w-7 h-7 sm:w-10 sm:h-10" />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative z-10 leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.2,
            type: 'spring',
            stiffness: 100,
          }}
        >
          Shaping the Future of Ceramics
        </motion.h2>

        {/* Description */}
        <motion.p
          className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-gray-700 relative z-10 leading-relaxed"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.6,
            delay: 0.3,
            type: 'spring',
            stiffness: 100,
          }}
        >
          With decades of industry expertise,{' '}
          <span className="font-semibold text-gray-800">Essen Ceramica</span>{' '}
          stands at the forefront of ceramic innovation — where tradition meets
          technology, and design meets durability.
        </motion.p>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-r from-[#f4f2fa] via-[#e7e3f0] to-[#ffffff] max-w-[1920px] mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Ready to Build Something Beautiful?
        </motion.h2>

        <motion.p
          className="text-sm sm:text-base md:text-lg text-gray-600 mb-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Let’s transform your vision into a masterpiece.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/contact')}
          className="inline-block bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold text-sm sm:text-base py-2.5 sm:py-3 px-6 sm:px-8 rounded-full shadow-md hover:shadow-xl transition duration-300"
        >
          Contact Us
        </motion.button>
      </motion.section>
    </div>
  );
};

export default Home;
