import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaCubes,
  FaThLarge,
  FaBorderStyle,
  FaGripHorizontal,
  FaLayerGroup,
  FaStar,
  FaRecycle,
  FaGlobe,
  FaHandsHelping,
} from 'react-icons/fa';
import { Calculator, Layers3 } from 'lucide-react';

import GVTImage from '../../assets/GVT_TILE.jpeg';
import PGVTImage from '../../assets/PGVT_TILE.jpeg';
import LargeFormatImage from '../../assets/LARGE_FORMATE_TILE.jpeg';
import WallImage from '../../assets/WALL_TILE.jpeg';
import FloorImage from '../../assets/FLOOR_TILE.jpeg';
import HeroImage from '../../assets/Tiles6.jpg';
import BackgroundSlider from './BackgroundSlider';
import { useLocation, useNavigate } from 'react-router-dom';

const tileTypes = [
  {
    title: 'Glazed Vitrified Tiles (GVT)',
    icon: <FaCubes />,
    desc: 'GVT tiles offer diverse patterns and durable finish ideal for high-traffic areas and luxury interiors.',
    image: GVTImage,
  },
  {
    title: 'Polished Glazed Vitrified Tiles (PGVT)',
    icon: <FaThLarge />,
    desc: 'Premium tiles with a mirror-like polished surface, perfect for upscale residential and commercial spaces.',
    image: PGVTImage,
  },
  {
    title: 'Large Format Tiles',
    icon: <FaBorderStyle />,
    desc: 'Create a seamless, spacious look with fewer grout lines and a sleek aesthetic.',
    image: LargeFormatImage,
  },
  {
    title: 'Wall Tiles',
    icon: <FaGripHorizontal />,
    desc: 'Stylish and functional tiles to elevate any vertical surface with texture and design.',
    image: WallImage,
  },
  {
    title: 'Floor Tiles',
    icon: <FaLayerGroup />,
    desc: 'Strong, slip-resistant floor tiles designed for elegance and endurance.',
    image: FloorImage,
  },
];

const features = [
  {
    icon: <FaStar />,
    title: 'Unmatched Quality',
    desc: 'Each tile meets international quality standards through rigorous testing.',
  },
  {
    icon: <FaRecycle />,
    title: 'Eco-Friendly',
    desc: 'We ensure responsible manufacturing for a sustainable future.',
  },
  {
    icon: <FaGlobe />,
    title: 'Global Presence',
    desc: 'Delivering ceramic excellence to 70+ countries worldwide.',
  },
  {
    icon: <FaHandsHelping />,
    title: 'Client First',
    desc: 'Personalized support from product selection to post-installation.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      type: 'spring',
      stiffness: 100,
    },
  }),
};

const Collection = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section
        className="relative h-[70vh] sm:h-[80vh] lg:h-[90vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Text content */}
        <motion.div
          className="relative z-10 text-center px-4 sm:px-6 max-w-3xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Signature Tile Collection
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-medium mb-3">
            Timeless Design, Flawless Finish — Crafted to Impress.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
            Discover tiles that combine artistic expression with precision
            craftsmanship. Our signature collection is designed to elevate any
            space with unmatched style and durability.
          </p>
        </motion.div>
      </section>

      {/* Tile Showcases Section */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-16 bg-gray-50">
        {/* Heading & Icon */}
        <motion.div
          className="text-center mb-16 flex flex-col items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Bouncing Icon */}
          <motion.div
            className="relative z-10 flex items-center justify-center mb-6"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          >
            <motion.div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
            >
              <Layers3 size={32} className="sm:size-10" />
            </motion.div>
          </motion.div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
            Explore Our Tile Categories
          </h2>

          {/* Subtext */}
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
            Each tile type is crafted with precision and passion to bring your
            spaces to life.
          </p>
        </motion.div>

        {/* Tile Cards */}
        <div className="max-w-7xl mx-auto space-y-20">
          {tileTypes.map((tile, i) => {
            const isReversed = i % 2 !== 0;

            return (
              <div
                key={tile.title}
                className={`flex flex-col-reverse md:flex-row items-center gap-10 ${
                  isReversed ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <motion.div
                  className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-xl"
                  initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  <img
                    src={tile.image}
                    alt={tile.title}
                    className="w-full h-[220px] sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>

                {/* Text Card */}
                <motion.div
                  className="w-full md:w-1/2 bg-white p-6 sm:p-8 rounded-2xl shadow-lg border-l-4 border-purple-600 text-center"
                  initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  {/* Icon - Always Centered */}
                  <motion.div
                    className="flex justify-center mb-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl text-purple-700 bg-purple-100 p-4 rounded-full inline-block">
                      {tile.icon}
                    </div>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
                    {tile.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {tile.desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Background Slider */}
      <div className="w-full">
        <BackgroundSlider />
      </div>

      {/* Why Choose Us */}
      <section className="bg-purple-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-700 mb-4 leading-tight">
            Why Choose Essen Ceramica?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            Our commitment to innovation, sustainability, and service excellence
            sets us apart in the global ceramics industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-6 rounded-xl text-center shadow-md hover:shadow-xl transition duration-300 flex flex-col items-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <motion.div className="text-purple-600 text-3xl sm:text-4xl mb-4 animate-bounce">
                {feature.icon}
              </motion.div>
              <h3 className="text-base sm:text-lg font-semibold text-purple-700">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#f9fafe] to-[#e5ecf5] text-center text-gray-800 overflow-hidden max-w-[1920px] mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        {/* Glowing Animated Background Circle */}
        <motion.div
          className="absolute top-10 left-1/2 -translate-x-1/2 w-32 sm:w-40 h-32 sm:h-40 bg-purple-300/20 rounded-full blur-2xl z-0"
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

        {/* Icon with Pulse */}
        <motion.div
          className="relative z-10 flex items-center justify-center mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        >
          <motion.div
            className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-white text-purple-700 flex items-center justify-center shadow-xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              ease: 'easeInOut',
            }}
          >
            <Calculator className="w-8 h-8 sm:w-10 sm:h-10" />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-tight relative z-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Need Help Planning Your Tile Layout?
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="text-sm sm:text-base md:text-lg mb-8 text-gray-600 max-w-2xl mx-auto relative z-10 leading-relaxed"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          Try our easy-to-use Tile Calculator to get precise quantity and layout
          suggestions instantly—save time and avoid extra costs.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          whileHover={{
            scale: 1.05,
            boxShadow: '0px 0px 12px rgba(128, 90, 213, 0.4)',
          }}
          onClick={() => navigate('/utilities/tile-calculator')}
          className="bg-purple-700 text-white text-sm sm:text-base px-6 sm:px-8 py-3 rounded-full font-semibold transition duration-300 ease-in-out hover:bg-purple-800 shadow-md relative z-10"
        >
          🚀 Launch Tile Calculator
        </motion.button>
      </motion.section>
    </div>
  );
};

export default Collection;
