import { motion } from 'framer-motion';
import { Avatar } from '@mui/material';

const CustomAvatar = ({ Icon }) => (
  <motion.div whileHover={{ scale: 1.2 }}>
    <Avatar
      sx={{
        backgroundColor: '#5a5a5a',
        width: 45,
        height: 45,
        '&:hover': {
          backgroundColor: '#141414',
          boxShadow: '0 8px 12px rgba(220, 0, 0, 0.2)',
        },
      }}
      className="cursor-pointer"
    >
      <Icon />
    </Avatar>
  </motion.div>
);

export default CustomAvatar;
