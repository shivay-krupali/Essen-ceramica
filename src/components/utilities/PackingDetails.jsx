import { motion } from 'framer-motion';

const packingData = [
  {
    size: '600 x 600 mm',
    thickness: '9 mm',
    pcsPerBox: 4,
    sqmPerBox: 1.44,
    weightPerBox: '28 kg',
    boxesPerPallet: 40,
    palletsPerContainer: 24,
    boxesPerContainer: 960,
    sqmPerContainer: 1382.4,
  },
  {
    size: '600 x 1200 mm',
    thickness: '9 mm',
    pcsPerBox: 2,
    sqmPerBox: 1.44,
    weightPerBox: '30 kg',
    boxesPerPallet: 42,
    palletsPerContainer: 21,
    boxesPerContainer: 882,
    sqmPerContainer: 1270.08,
  },
  {
    size: '800 x 800 mm',
    thickness: '9 mm',
    pcsPerBox: 3,
    sqmPerBox: 1.92,
    weightPerBox: '40 kg',
    boxesPerPallet: 36,
    palletsPerContainer: 20,
    boxesPerContainer: 720,
    sqmPerContainer: 1382.4,
  },
  {
    size: '800 x 1600 mm',
    thickness: '9 mm',
    pcsPerBox: 2,
    sqmPerBox: 2.56,
    weightPerBox: '53 kg',
    boxesPerPallet: 28,
    palletsPerContainer: 18,
    boxesPerContainer: 504,
    sqmPerContainer: 1290.24,
  },
  {
    size: '1200 x 2400 mm',
    thickness: '9 mm',
    pcsPerBox: 1,
    sqmPerBox: 2.88,
    weightPerBox: '61 kg',
    boxesPerPallet: 15,
    palletsPerContainer: 14,
    boxesPerContainer: 210,
    sqmPerContainer: 604.8,
  },
];

const PackingDetails = () => {
  return (
    <section>
      <motion.h1
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Packing Details
      </motion.h1>

      <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full border border-gray-300 text-sm sm:text-base">
          <thead className="bg-gray-100 text-gray-700 font-medium">
            <tr>
              <th className="px-4 py-3 border">Tile Size</th>
              <th className="px-4 py-3 border">Thickness</th>
              <th className="px-4 py-3 border">Pcs/Box</th>
              <th className="px-4 py-3 border">Sq.m/Box</th>
              <th className="px-4 py-3 border">Weight/Box</th>
              <th className="px-4 py-3 border">Boxes/Pallet</th>
              <th className="px-4 py-3 border">Pallets/Container</th>
              <th className="px-4 py-3 border">Boxes/Container</th>
              <th className="px-4 py-3 border">Sq.m/Container</th>
            </tr>
          </thead>
          <tbody>
            {packingData.map((item, index) => (
              <motion.tr
                key={index}
                className="text-center bg-white hover:bg-gray-50 transition"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <td className="px-4 py-3 border">{item.size}</td>
                <td className="px-4 py-3 border">{item.thickness}</td>
                <td className="px-4 py-3 border">{item.pcsPerBox}</td>
                <td className="px-4 py-3 border">{item.sqmPerBox}</td>
                <td className="px-4 py-3 border">{item.weightPerBox}</td>
                <td className="px-4 py-3 border">{item.boxesPerPallet}</td>
                <td className="px-4 py-3 border">{item.palletsPerContainer}</td>
                <td className="px-4 py-3 border">{item.boxesPerContainer}</td>
                <td className="px-4 py-3 border">{item.sqmPerContainer}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default PackingDetails;
