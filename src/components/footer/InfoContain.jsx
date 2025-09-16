import React from 'react';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import { motion } from 'framer-motion';

const InfoContain = ({ contactData = {} }) => {
  return (
    <motion.div
      className="p-4"
      whileInView={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h5 className="text-xl sm:text-2xl font-semibold text-white mb-4">
        {contactData.title}
      </h5>
      <div className="flex items-start gap-x-3">
        <div className="pt-1">
          <FmdGoodOutlinedIcon className="text-white w-6 h-6 sm:w-8 sm:h-8" />
        </div>
        <div className="min-w-0">
          {typeof contactData?.data === 'string' ? (
            <p className="text-sm sm:text-md text-gray-400 leading-relaxed">
              {contactData.data}
            </p>
          ) : (
            Object.entries(contactData?.data).map(([label, value]) => (
              <p key={label} className="text-sm sm:text-md text-gray-400 mb-1">
                <span className="font-medium text-white">{label}:</span> {value}
              </p>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default InfoContain;
