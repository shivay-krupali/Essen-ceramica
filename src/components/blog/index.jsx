import React from 'react';
import { motion } from 'framer-motion';
import { Layers, BookOpen } from 'lucide-react';
import {
  FaLeaf,
  FaGem,
  FaGlobe,
  FaHeart,
  FaCheck,
  FaLightbulb,
  FaFeather,
  FaPenNib,
  FaBookOpen,
  FaComments,
} from 'react-icons/fa';
import Blog1 from '../../assets/Blog_Tile_1.jpg';
import Blog2 from '../../assets/Blog_Tile_2.jpg';
import Blog3 from '../../assets/Blog_Tile_3.jpg';
import Blog4 from '../../assets/Blog_Tile_4.jpg';
import { useNavigate } from 'react-router-dom';

const articles = [
  {
    title: "Elevate Your Interiors with Essen's Premium Tiles",
    description:
      'Discover how our GVT and PGVT tiles can enhance the appeal and functionality of your space. Learn why our products are a top choice for homes and businesses.',
    image: Blog1,
  },
  {
    title:
      'Sustainability in Tile Manufacturing: Essen’s Eco-Friendly Initiatives',
    description:
      'Learn about our commitment to the planet through eco-conscious production processes and sustainable material choices.',
    image: Blog2,
  },
  {
    title: 'Global Trends in Tile Design: Stay Ahead with Essen',
    description:
      'Explore the latest international design trends and see how Essen Ceramica integrates them to keep your spaces stylish and modern.',
    image: Blog3,
  },
  {
    title: 'The Art of Choosing the Right Tile for Every Space',
    description:
      'Tips and expert guidance to help you pick the perfect tiles for your kitchens, bathrooms, living rooms, and commercial spaces.',
    image: Blog4,
  },
];

const reasons = [
  {
    icon: <FaCheck className="text-green-500 text-3xl" />,
    title: 'Unmatched Quality',
    text: 'Our tiles undergo rigorous quality control to meet the highest global standards.',
  },
  {
    icon: <FaLightbulb className="text-yellow-400 text-3xl" />,
    title: 'Innovative Designs',
    text: 'We stay ahead of trends to offer timeless, contemporary tile solutions.',
  },
  {
    icon: <FaLeaf className="text-green-600 text-3xl" />,
    title: 'Sustainable Practices',
    text: 'Our eco-friendly processes minimize environmental impact without compromising quality.',
  },
  {
    icon: <FaGlobe className="text-blue-600 text-3xl" />,
    title: 'Global Reach',
    text: 'Exporting to over 70 countries, our tiles are trusted worldwide.',
  },
  {
    icon: <FaHeart className="text-red-400 text-3xl" />,
    title: 'Customer-Centric Approach',
    text: 'From selection to after-sales, we’re here to support every step of your journey.',
  },
];

const Blog = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-800">
      <section className="text-center py-12 sm:py-16 px-4 sm:px-6 lg:px-12 bg-white">
        {/* Animated Icon */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        >
          <motion.div
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-purple-200 text-purple-700 flex items-center justify-center shadow-xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              repeat: Infinity,
              duration: 1,
              ease: 'easeInOut',
            }}
          >
            <BookOpen size={36} />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-700 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome to Our Blog
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Insights, trends, and inspiration to help you create elegant spaces
          with <strong>Essen Ceramica</strong> tiles.
        </motion.p>
      </section>

      {/* Articles Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {articles.map((article, i) => {
          const isReversed = i % 2 !== 0;
          const icons = [
            <FaFeather />,
            <FaLightbulb />,
            <FaPenNib />,
            <FaBookOpen />,
            <FaComments />,
          ];
          const icon = icons[i % icons.length];

          return (
            <div
              key={article.title}
              className={`flex flex-col-reverse sm:flex-col md:flex-row items-center gap-8 sm:gap-12 ${
                isReversed ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Article Image */}
              <motion.div
                className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-xl"
                initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-[240px] sm:h-[280px] md:h-[320px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>

              {/* Article Text */}
              <motion.div
                className="w-full md:w-1/2 bg-white p-6 rounded-2xl shadow-lg border-l-4 border-purple-600"
                initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="flex flex-col items-center md:items-start text-purple-700 mb-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  {/* Icon */}
                  <div className="bg-purple-100 p-4 rounded-full text-3xl sm:text-4xl mb-2">
                    {icon}
                  </div>

                  {/* Title */}
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center md:text-left">
                    {article.title}
                  </h2>
                </motion.div>

                {/* Description */}
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed text-center md:text-left">
                  {article.description}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Why Choose Us */}
      <section className="bg-purple-50 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-700 mb-8 sm:mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Why Choose Essen Ceramica?
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-500 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                {/* Icon */}
                <div className="mb-4 animate-bounce text-3xl sm:text-4xl">
                  {reason.icon}
                </div>

                {/* Title */}
                <h4 className="text-base sm:text-lg md:text-xl font-semibold text-purple-700 mb-2">
                  {reason.title}
                </h4>

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-600">
                  {reason.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="text-center py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gray-50 rounded-2xl shadow-md">
        {/* Animated Icon */}
        <motion.div
          className="w-14 h-14 mx-auto mb-5 flex items-center justify-center rounded-full bg-purple-100 text-purple-700 shadow-lg"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <Layers size={28} />
          {/* Replace with LayoutGrid or Boxes if preferred */}
        </motion.div>

        {/* Text */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Ready to transform your space with tiles that blend innovation,
          elegance, and quality?
        </motion.p>

        {/* CTA Button */}
        <motion.button
          className="mt-6 inline-flex items-center gap-x-2 px-5 sm:px-6 py-3 sm:py-3.5 bg-purple-700 text-white text-sm sm:text-base font-medium rounded-full shadow-xl hover:bg-purple-800 transition-all duration-300 whitespace-nowrap"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/collection')}
        >
          Explore Our Collection
        </motion.button>
      </section>
    </div>
  );
};

export default Blog;
