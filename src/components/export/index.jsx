import { motion } from 'framer-motion';
import {
  FaGlobe,
  FaGlobeAsia,
  FaBoxes,
  FaPhoneAlt,
  FaHandshake,
  FaWarehouse,
  FaShippingFast,
  FaTruckMoving,
  FaShip,
  FaMapMarkedAlt,
  FaUserCheck,
  FaTruck,
} from 'react-icons/fa';
import { MdOutlineDesignServices } from 'react-icons/md';

import usa from '../../assets/flags/usa.png';
import india from '../../assets/flags/india.png';
import germany from '../../assets/flags/germany.png';
import france from '../../assets/flags/france.png';
import italy from '../../assets/flags/italy.png';
import japan from '../../assets/flags/japan.png';
import china from '../../assets/flags/china.png';
import uk from '../../assets/flags/uk.png';
import brazil from '../../assets/flags/brazil.png';
import australia from '../../assets/flags/australia.png';

import exportVideo from '../../assets/videos/Animation_Export.mp4';
import deliveryVideo from '../../assets/videos/Animation_Delivery.mp4';
import importVideo from '../../assets/videos/Animation_Import.mp4';
import trackVideo from '../../assets/videos/Animation_Track.mp4';
import DeliveryTruck from '../../assets/Delivery truck.jpg';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const flags = [
  { image: usa, name: 'USA' },
  { image: india, name: 'India' },
  { image: germany, name: 'Germany' },
  { image: france, name: 'France' },
  { image: italy, name: 'Italy' },
  { image: japan, name: 'Japan' },
  { image: china, name: 'China' },
  { image: uk, name: 'UK' },
  { image: brazil, name: 'Brazil' },
  { image: australia, name: 'Australia' },
];

const videos = [
  {
    src: exportVideo,
    label: 'Exporting Ceramica from Our Plant',
    desc: 'Our ceramics are meticulously packed and prepared for global shipping right from the heart of India.',
  },
  {
    src: deliveryVideo,
    label: 'Truck Delivery in Action',
    desc: 'Experience the strength of our delivery logistics ensuring safe and on-time transport.',
  },
  {
    src: importVideo,
    label: 'Importing to Global Destinations',
    desc: 'Smooth customs handling and seamless transition into ports across the globe.',
  },
  {
    src: trackVideo,
    label: 'Tracking the Journey: Source to Destination',
    desc: 'Live monitoring from source to destination to ensure your order’s safety and timeliness.',
  },
];

const steps = [
  { icon: '🏭', label: 'Exporter' },
  { icon: '🚚', label: 'Truck Dispatch' },
  { icon: '🚢', label: 'Ship Transport' },
  { icon: '📦', label: 'Port Unload' },
  { icon: '🏠', label: 'Customer' },
];

const internationalReasons = [
  {
    icon: <FaGlobe size={40} className="text-purple-600" />,
    title: 'Trusted Global Presence',
    text: 'Supplying to 70+ countries with long-standing partnerships worldwide.',
  },
  {
    icon: <FaBoxes size={40} className="text-purple-600" />,
    title: 'Unmatched Product Variety',
    text: 'GVT, PGVT, Large Format, Outdoor, Parking, and Customized Tiles.',
  },
  {
    icon: <MdOutlineDesignServices size={40} className="text-purple-600" />,
    title: 'Tailored Designs',
    text: 'Custom tile patterns suited for cultural and regional preferences.',
  },
];

const Export = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div style={{ backgroundColor: '#fff', color: '#333', overflow: 'hidden' }}>
      <section
        className="relative flex items-center justify-center text-center px-4 sm:px-6 py-20 min-h-[80vh] sm:min-h-[85vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(255,255,255,0.96), rgba(248,248,248,0.95)), url('/export-bg.jpg')",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="max-w-4xl w-full px-4 sm:px-6 py-6"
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
              transition={{
                repeat: Infinity,
                duration: 1.2,
                ease: 'easeInOut',
              }}
            >
              <FaGlobeAsia size={32} className="sm:size-10" />
            </motion.div>
          </motion.div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-800 leading-tight">
            Crafting Connections <br />
            <span className="text-yellow-500">Across Continents</span>
          </h1>

          {/* Subheading 1 */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg md:text-xl text-gray-700 font-medium mt-6 max-w-3xl mx-auto"
          >
            From Indian soil to <strong>global success</strong> – delivering{' '}
            <em>elegance</em>, <em>durability</em>, and <em>design</em> to{' '}
            <span className="text-orange-600 font-semibold">
              70+ countries worldwide
            </span>
            .
          </motion.p>

          {/* Subheading 2 */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            viewport={{ once: true }}
            className="text-sm sm:text-base md:text-lg text-gray-500 mt-4 leading-relaxed"
          >
            Trusted by global architects and developers for timeless tile
            solutions with Indian soul and international class.
          </motion.p>
        </motion.div>
      </section>

      <section className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          {/* Heading */}
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Why International Clients Choose Essen
          </motion.h2>

          {/* Subheading */}
          <motion.p
            className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            From New York to Nairobi, our ceramic excellence travels the world.
          </motion.p>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {internationalReasons.map((reason, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 animate-bounce text-purple-600 text-3xl">
                  {reason.icon}
                </div>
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

      <section className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        {/* Icon */}
        <motion.div
          className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl mx-auto mb-6"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
        >
          <FaTruckMoving size={30} className="sm:size-9" />
        </motion.div>

        {/* Heading and Subtext */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Our Export Journey in Motion
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover the journey of excellence that brings our tiles to homes
            and businesses worldwide.
          </p>
        </div>

        {/* Video Rows */}
        <div className="max-w-7xl mx-auto space-y-20">
          {videos.map((video, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={video.label}
                className={`flex flex-col-reverse md:flex-row items-center gap-10 ${
                  isReversed ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Cropped Video Block */}
                <motion.div
                  className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-xl"
                  initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  {/* Custom height crop instead of full aspect ratio */}
                  <div className="relative w-full h-[270px] sm:h-[360px] md:h-[380px] lg:h-[400px] xl:h-[420px] overflow-hidden rounded-2xl">
                    <video
                      src={video.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  </div>
                </motion.div>

                {/* Text Content */}
                <motion.div
                  className="w-full md:w-1/2 bg-white p-6 sm:p-8 rounded-2xl shadow-lg border-l-4 border-purple-600 text-center"
                  initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
                    {video.label}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {video.desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="relative bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto z-10 relative">
          {[
            {
              icon: <FaPhoneAlt size={24} />,
              title: '1. Inquiry & Consultation',
            },
            {
              icon: <FaBoxes size={24} />,
              title: '2. Samples & Catalogs',
            },
            {
              icon: <FaHandshake size={24} />,
              title: '3. Order Confirmation',
            },
            {
              icon: <FaWarehouse size={24} />,
              title: '4. Packaging & Palletizing',
            },
            {
              icon: <FaShippingFast size={24} />,
              title: '5. Global Shipping',
            },
          ].map((step, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-md flex flex-col items-center border border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15, type: 'spring' }}
            >
              {/* Icon with Hover Effect */}
              <motion.div
                className="w-12 h-12 mb-4 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center shadow-md"
                whileHover={{ scale: 1.2, rotate: [0, 5, -5, 0] }}
                transition={{ type: 'spring', stiffness: 300, damping: 10 }}
              >
                {step.icon}
              </motion.div>

              {/* Step Title */}
              <h3 className="text-sm sm:text-base font-semibold text-indigo-700 tracking-wide leading-snug">
                {step.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>

      <section className="relative py-16 overflow-hidden bg-white">
        <motion.div
          className="absolute bottom-0 -left-[200px] w-[140px] sm:w-[180px] md:w-[220px] lg:w-[240px] z-10"
          animate={{ x: '120vw' }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'linear',
            duration: 10,
          }}
        >
          <img
            src={DeliveryTruck}
            alt="Animated Delivery Truck"
            className="w-full h-auto"
          />
        </motion.div>
      </section>

      <section className="py-8 bg-white overflow-hidden">
        <div className="relative w-full overflow-x-hidden">
          <div className="flag-track px-6">
            {[...flags, ...flags].map((flag, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="flex flex-col items-center text-center min-w-[100px] sm:min-w-[120px] mx-2"
              >
                <img
                  src={flag.image}
                  alt={flag.name}
                  className="w-16 sm:w-20 h-11 sm:h-14 object-cover rounded-md shadow-md mb-2"
                />
                <span className="text-sm sm:text-base font-medium text-gray-800 whitespace-nowrap">
                  {flag.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Styles */}
        <style jsx>{`
          .flag-track {
            display: flex;
            gap: 2rem;
            width: max-content;
            animation: scroll 25s linear infinite;
          }

          @keyframes scroll {
            0% {
              transform: translateX(0%);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
      </section>
    </div>
  );
};

export default Export;
