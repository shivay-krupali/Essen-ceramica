import Logo from '../../assets/APP_LOGO.png';
import { Avatar, Divider } from '@mui/material';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import {
  FOOTER_DATA_LIST,
  HEADER_CONTACT_DETAILS,
} from '../../helper/Constants';
import { motion } from 'framer-motion';
import InfoContain from './InfoContain';
import ListContain from './ListContain';
import CustomAvatar from '../../UI/Avatar/CustomAvatar';

const Footer = () => (
  <footer className="grid grid-cols-1 lg:grid-cols-12 text-white">
    {/* Left Section */}
    <section className="bg-[#1e1e1e] px-5 py-10 lg:col-span-4">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex justify-center sm:justify-start lg:justify-center">
          <img
            src={Logo}
            alt="App Logo"
            className="w-[50%] sm:w-[40%] md:w-[30%] lg:w-[40%]"
          />
        </div>

        <Divider className="bg-[#40423f]" />

        <motion.p
          className="text-sm sm:text-base"
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ delay: 0.2 }}
        >
          Essen Ceramica specializes in GVT and PGVT tiles, delivering
          excellence with every piece.
        </motion.p>

        <motion.p
          className="text-sm sm:text-base"
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ delay: 0.4 }}
        >
          Crafted by skilled artisans, our tiles embody durability, beauty, and
          precision.
        </motion.p>

        <div className="flex flex-wrap justify-center sm:justify-start lg:justify-center gap-4">
          {[
            FacebookOutlinedIcon,
            TwitterIcon,
            InstagramIcon,
            LinkedInIcon,
            YouTubeIcon,
          ].map((Icon, idx) => (
            <CustomAvatar key={`social-icon-${idx}`} Icon={Icon} />
          ))}
        </div>
      </motion.div>
    </section>

    {/* Right Section */}
    <section className="bg-[#141414] lg:col-span-8 px-6 sm:px-8 py-10">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {FOOTER_DATA_LIST.map((data) => (
          <ListContain key={data.title} data={data} />
        ))}
      </motion.div>

      <Divider className="my-6 bg-[#40423f]" />

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {HEADER_CONTACT_DETAILS.map((contact) => (
          <InfoContain key={contact.title} contactData={contact} />
        ))}
      </motion.div>
    </section>
  </footer>
);

export default Footer;
