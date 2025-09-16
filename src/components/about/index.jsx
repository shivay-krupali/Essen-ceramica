import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Star,
  ShieldCheck,
  Brush,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Factory,
} from 'lucide-react';
import whoWeAreImg from '../../assets/WHO_WE_ARE.png';
import missionImg from '../../assets/OUR_MISSION.jpg';
import visionImg from '../../assets/OUR_VISION.jpg';
import legacyImg from '../../assets/Our Legacy.jpg';
import madeInIndiaImg from '../../assets/Made in india.jpg';
import videoGalleryImg from '../../assets/Tiles6.jpg';
import Trusted_Global_Supplier from '../../assets/Trusted Global Supplier.jpg';
import Unmatched_Product_Quality from '../../assets/Unmatched Product Quality.jpeg';
import Worldwide_Export_Logistics from '../../assets/Worldwide Export & Logistics.jpg';
import Customer_First_Approach from '../../assets/Customer-First Approach.jpg';
import CustomAvatar from '../../UI/Avatar/CustomAvatar';
import { useLocation } from 'react-router-dom';

// Animation Variants
const iconAnimation = {
  initial: { y: 0, scale: 1 },
  animate: {
    y: [0, -10, 0],
    scale: [1, 1.05, 1],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, delay: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: 'easeOut',
    },
  }),
};

const zoomIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: (i = 0) => ({
    scale: 1,
    opacity: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

const bounceUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (i = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.2,
      type: 'spring',
      stiffness: 300,
    },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const sliderData = [
  {
    img: Trusted_Global_Supplier,
    title: 'Trusted Global Supplier',
    subtitle:
      'With decades of experience and partnerships across 40+ countries, Essen Ceramica is the name builders and architects trust worldwide.',
  },
  {
    img: Unmatched_Product_Quality,
    title: 'Unmatched Product Quality',
    subtitle:
      'Every tile is crafted using cutting-edge technology and strict quality checks — delivering superior durability, finish, and visual appeal.',
  },
  {
    img: Worldwide_Export_Logistics,
    title: 'Worldwide Export & Logistics',
    subtitle:
      'Seamless international shipping with smart packaging, timely delivery, and full export documentation support for hassle-free imports.',
  },
  {
    img: Customer_First_Approach,
    title: 'Customer-First Approach',
    subtitle:
      'From consultation to delivery, we prioritize your vision. Our dedicated support ensures customized solutions and flawless execution.',
  },
];

const stats = [
  { label: '30+', value: 'Countries Served' },
  { label: '35%', value: 'Avg. Annual Export Growth' },
  { label: '98.7%', value: 'Customer Satisfaction' },
  { label: '100%', value: 'Automated Production' },
];

const reasons = [
  {
    icon: <Globe className="text-green-500 text-3xl" />,
    title: 'Global Reach, Local Touch',
    text: 'From India to the world, Essen delivers ceramic solutions with a personal approach while upholding Indian roots of precision, creativity, and trust.',
  },
  {
    icon: <Brush className="text-yellow-400 text-3xl" />,
    title: 'Design-Driven Excellence',
    text: 'Our collections blend aesthetic appeal with functional performance—ideal for residential, commercial, and industrial spaces.',
  },
  {
    icon: <ShieldCheck className="text-green-600 text-3xl" />,
    title: 'Unwavering Quality Control',
    text: 'Each tile undergoes rigorous testing for durability, finish, and strength, meeting international quality benchmarks.',
  },
  {
    icon: <Star className="text-blue-600 text-3xl" />,
    title: 'Customized Solutions',
    text: 'We provide bespoke finishes and design support tailored to unique project requirements.',
  },
  {
    icon: <HelpCircle className="text-red-400 text-3xl" />,
    title: 'Exceptional Support',
    text: 'Responsive service, timely deliveries, and expert assistance at every step of your journey with Essen.',
  },
];

export default function About() {
  const { pathname } = useLocation();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % sliderData.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + sliderData.length) % sliderData.length);

  return (
    <div className="bg-white text-gray-800 overflow-hidden">
      {/* Fullscreen Image Slider */}
      <div className="relative w-full h-[100dvh] overflow-hidden bg-black">
        {/* Slide Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={sliderData[current].img}
            src={sliderData[current].img}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-contain sm:object-cover"
          />
        </AnimatePresence>

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white px-4 sm:px-6">
          <motion.h1
            key={sliderData[current].title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 leading-snug"
          >
            {sliderData[current].title}
          </motion.h1>

          <motion.p
            key={sliderData[current].subtitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="text-sm sm:text-base md:text-xl max-w-xl leading-relaxed"
          >
            {sliderData[current].subtitle}
          </motion.p>
        </div>

        {/* Arrows */}
        <motion.div
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <CustomAvatar Icon={ChevronLeft} />
        </motion.div>

        <motion.div
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <CustomAvatar Icon={ChevronRight} />
        </motion.div>
      </div>

      {/* Hero Section */}
      <div className="relative w-full min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] bg-[#f1f5f9] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        {/* Animated Icon in Circle */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconAnimation}
          className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-6"
        >
          <Factory size={32} className="sm:size-10 text-indigo-600" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-800 leading-tight"
        >
          Crafting Global Impressions Through Ceramic Excellence
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl px-2"
        >
          Elevating interiors worldwide with the timeless elegance of Indian
          ceramic innovation.
        </motion.p>
      </div>

      <div>
        {/* Who We Are Section */}
        <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-16">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            {/* Text */}
            <motion.div
              className="w-full lg:w-1/2 space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                Who We Are
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Welcome to{' '}
                <span className="font-semibold text-blue-700">
                  Essen Ceramica
                </span>
                , where innovation meets craftsmanship and tradition inspires
                transformation. As one of India’s emerging global ceramic tile
                exporters, we deliver more than just tiles—we offer timeless
                solutions that define luxury, enhance spaces, and exceed
                expectations.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                With a deep understanding of global trends and an unwavering
                commitment to quality, we proudly collaborate with architects,
                designers, and importers worldwide to bring visionary spaces to
                life.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              className="w-full lg:w-1/2 rounded-xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={whoWeAreImg}
                alt="Who We Are"
                className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          </div>
        </section>

        {/* Our Mission Section */}
        <section className="w-full bg-gray-100 py-12 px-4 sm:px-6 lg:px-16">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-10">
            {/* Text */}
            <motion.div
              className="w-full lg:w-1/2 space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-700">
                Our Mission
              </h3>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                To redefine the ceramic landscape by producing world-class tiles
                that combine artistry, technology, and sustainability. We aim to
                enhance lifestyles globally—one tile at a time—while maintaining
                a relentless focus on quality, service, and innovation.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              className="w-full lg:w-1/2 rounded-xl overflow-hidden shadow-md"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={missionImg}
                alt="Our Mission"
                className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          </div>
        </section>

        {/* Our Vision Section */}
        <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-16">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            {/* Text */}
            <motion.div
              className="w-full lg:w-1/2 space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-700">
                Our Vision
              </h3>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                To be a globally admired brand recognized for design innovation,
                enduring quality, and ethical excellence. Essen Ceramica
                envisions a future where every tile we craft becomes a symbol of
                beauty, durability, and purposeful living—built responsibly,
                delivered globally.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              className="w-full lg:w-1/2 rounded-xl overflow-hidden shadow-md"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={visionImg}
                alt="Our Vision"
                className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          </div>
        </section>

        {/* Why Choose Essen Ceramica */}
        <section className="bg-purple-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-700 mb-10 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Why Choose Essen Ceramica?
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {reasons.map((reason, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="mb-4 animate-bounce">{reason.icon}</div>
                  <h4 className="text-base sm:text-lg font-semibold text-purple-700 mb-2">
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

        {/* Our Legacy */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={zoomIn}
          className="relative w-full h-[80vh] max-h-[700px] overflow-hidden shadow-xl mb-1"
        >
          <img
            src={legacyImg}
            alt="Legacy"
            className="absolute inset-0 w-full h-full object-cover brightness-50"
          />
          <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold !text-white mb-4 leading-tight">
              Our Legacy
            </h2>
            <p className="text-sm sm:text-base md:text-lg max-w-3xl font-normal text-white leading-relaxed">
              Essen Ceramica carries forward a tradition of ceramic excellence
              rooted in values, craftsmanship, and customer satisfaction. From a
              modest start to a trusted exporter serving multiple countries, our
              journey reflects resilience, vision, and a passion for perfection.
            </p>
          </div>
        </motion.div>

        {/* Made in India */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={zoomIn}
          className="relative w-full h-[80vh] max-h-[700px] overflow-hidden"
        >
          <img
            src={madeInIndiaImg}
            alt="Made in India"
            className="absolute inset-0 w-full h-full object-cover brightness-50"
          />
          <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold !text-white mb-4 leading-tight">
              Proudly Made in India
            </h2>
            <p className="text-sm sm:text-base md:text-lg max-w-3xl font-normal text-white leading-relaxed">
              At Essen Ceramica, we take immense pride in manufacturing our
              tiles in India—fueling domestic innovation and supporting the
              global ‘Make in India’ movement. Every product echoes Indian
              craftsmanship, empowered by advanced technology and global quality
              benchmarks.
            </p>
          </div>
        </motion.div>

        {/* At a Glance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-gradient-to-br from-sky-50 to-white py-16 px-4 sm:px-6 lg:px-8"
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-blue-900"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            At a Glance
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{
                  y: -5,
                  scale: 1.05,
                  transition: { type: 'spring', stiffness: 300 },
                }}
                className="bg-white text-center p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <motion.div
                  variants={iconVariants}
                  className="mb-4 flex justify-center"
                >
                  {stat.icon}
                </motion.div>
                <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-1">
                  {stat.label}
                </h3>
                <p className="text-base md:text-lg font-medium text-gray-600">
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Word */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-sky-50 space-y-10"
        >
          <motion.div
            variants={scaleIn}
            className="flex justify-center animate-pulse"
          >
            <HeartHandshake className="w-12 sm:w-16 h-12 sm:h-16 text-blue-600" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-2xl sm:text-3xl md:text-5xl font-bold text-blue-800"
          >
            Final Word
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-sm sm:text-base md:text-lg max-w-3xl mx-auto text-gray-700 leading-relaxed font-medium"
          >
            At <strong className="text-blue-600">Essen Ceramica</strong>, your
            vision is our blueprint.
            <br />
            <span className="inline-block mt-2">
              Join hands with us to create spaces that leave a lasting
              impression.
            </span>
            <br />
            <span className="font-semibold text-blue-600 block mt-4 text-lg sm:text-xl">
              We don’t just build surfaces—we build trust, elegance, and
              timeless value.
            </span>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
