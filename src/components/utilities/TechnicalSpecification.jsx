import { motion } from 'framer-motion';

const TechnicalSpecification = () => {
  const specs = [
    { title: 'Water Absorption', value: '< 0.05%' },
    { title: 'Breaking Strength', value: '> 1300 N' },
    { title: 'Scratch Hardness', value: '7 Mohs' },
    { title: 'Chemical Resistance', value: 'Excellent' },
    { title: 'Frost Resistance', value: 'Yes' },
    { title: 'Thermal Shock Resistance', value: 'Yes' },
    { title: 'Stain Resistance', value: 'Class 5' },
    { title: 'Slip Resistance', value: 'R9 - R12' },
  ];

  return (
    <section>
      <div className="max-w-4xl mx-auto text-center mb-10">
        <motion.h1
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Technical Specifications
        </motion.h1>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
        {specs.map((spec, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-md flex flex-col items-center text-center border border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.1,
              duration: 0.6,
              type: 'spring',
            }}
            viewport={{ once: true }}
          >
            <h3 className="text-base sm:text-lg font-semibold text-indigo-600 tracking-wide">
              {spec.title}
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mt-2">
              {spec.value}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechnicalSpecification;
