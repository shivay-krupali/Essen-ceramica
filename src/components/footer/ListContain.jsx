import React from 'react';
import KeyboardDoubleArrowRightOutlinedIcon from '@mui/icons-material/KeyboardDoubleArrowRightOutlined';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ListContain = ({ data = {} }) => {
  const navigate = useNavigate();
  const isClickableGroup = ['Quick Links', 'Utilities'].includes(data?.title);

  return (
    <motion.div
      className="py-2 sm:py-4"
      whileInView={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h5 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-4">
        {data?.title}
      </h5>
      <ul className="space-y-2">
        {data?.dataList?.map((item, index) => {
          const isClickable = isClickableGroup && item?.path;
          return (
            <motion.li
              key={`${data?.title}-${item?.label || index}`}
              className={`flex items-center text-gray-400 group hover:text-white ${
                isClickable ? 'cursor-pointer' : 'cursor-default'
              }`}
              whileHover={isClickable ? { scale: 1.05, x: 5 } : {}}
              transition={{ type: 'spring', stiffness: 300 }}
              onClick={() => isClickable && navigate(item.path)}
            >
              <KeyboardDoubleArrowRightOutlinedIcon className="text-gray-400 group-hover:text-white transition" />
              <span className="ml-2 text-sm sm:text-md">
                {item?.label || item}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
};

export default ListContain;
