import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const tileSizes = [
  { label: '300 x 600 mm', area: 0.18 },
  { label: '600 x 600 mm', area: 0.36 },
  { label: '600 x 1200 mm', area: 0.72 },
  { label: '800 x 1600 mm', area: 1.28 },
  { label: '1200 x 1800 mm', area: 2.16 },
  { label: '1200 x 2400 mm', area: 2.88 },
  { label: '800 x 2400 mm', area: 1.92 },
];

export default function TileCalculator() {
  const { pathname } = useLocation();
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [selectedTile, setSelectedTile] = useState('');
  const [results, setResults] = useState(null);

  const calculate = () => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    const tile = tileSizes.find((t) => t.label === selectedTile);
    if (!l || !w || !tile) return;

    const areaSqFt = l * w;
    const areaSqM = areaSqFt * 0.092903;
    const tilesNeeded = Math.ceil(areaSqM / tile.area);
    const boxes = Math.ceil(tilesNeeded / 4);

    setResults({
      areaSqFt: areaSqFt.toFixed(2),
      areaSqM: areaSqM.toFixed(2),
      tilesNeeded,
      boxes,
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="px-4 py-10 max-w-7xl mx-auto">
      {/* Icon with Pulse */}
      <motion.div
        className="relative z-10 flex items-center justify-center mb-6"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
      >
        <motion.div
          className="w-20 h-20 rounded-full bg-white text-purple-700 flex items-center justify-center shadow-xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
            ease: 'easeInOut',
          }}
        >
          <Calculator size={40} />
        </motion.div>
      </motion.div>
      <motion.h1
        className="text-4xl font-bold text-center mb-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Tile Calculator
      </motion.h1>
      <motion.p
        className="text-center text-gray-600 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Use our tiles calculator to estimate the number of tiles required for
        your project & ensure accurate measurements.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Left: Calculator Form */}
        <motion.div
          className="bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-lg space-y-5 flex flex-col justify-between max-w-xl mx-auto w-full"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-semibold text-blue-600">
            Calculation
          </h3>

          {/* Length Input */}
          <div>
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-700">
              Length (ft)
            </label>
            <input
              type="number"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              placeholder="Enter length"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Width Input */}
          <div>
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-700">
              Width (ft)
            </label>
            <input
              type="number"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              placeholder="Enter width"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Tile Size Dropdown */}
          <div>
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-700">
              Tile Size
            </label>
            <select
              value={selectedTile}
              onChange={(e) => setSelectedTile(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select tile size</option>
              {tileSizes.map((tile) => (
                <option key={tile.label} value={tile.label}>
                  {tile.label}
                </option>
              ))}
            </select>
          </div>

          {/* Button */}
          <button
            onClick={calculate}
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md text-sm sm:text-base hover:bg-blue-700 transition"
          >
            Calculate
          </button>
        </motion.div>

        {/* Center: Tips + Visual Grid */}
        <motion.div
          className="bg-white p-4 sm:p-6 rounded-xl shadow-md overflow-hidden flex flex-col h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {/* Section Title */}
          <div className="text-center text-sm sm:text-base font-semibold text-blue-700 mb-3">
            Tips
          </div>

          {/* Tips List */}
          <div className="bg-blue-50 text-blue-900 border border-blue-200 p-3 rounded-md text-xs sm:text-sm mb-4">
            <ul className="list-disc pl-5 space-y-1">
              <li>Length and Width Dimensions are in feet.</li>
              <li>1 Foot = 0.3048 Meter</li>
              <li>1 Meter = 3.28084 Feet</li>
              <li>1 Meter = 100 Centimeters</li>
              <li>1 Centimeter = 0.01 Meter</li>
            </ul>
          </div>

          {/* Axes & Visual Grid */}
          <div className="relative flex-grow overflow-hidden">
            {/* Horizontal Axis */}
            <div className="absolute top-10 left-14 right-4 h-0.5 bg-gray-500">
              <div className="absolute left-1/2 -translate-x-1/2 -top-5 px-2 text-sm font-semibold bg-white whitespace-nowrap">
                X (ft)
              </div>
            </div>

            {/* Vertical Axis */}
            <div className="absolute top-10 bottom-6 left-14 w-0.5 bg-gray-500">
              <div className="absolute top-1/2 -translate-y-1/2 -left-10 px-2 text-sm font-semibold bg-white transform -rotate-90 whitespace-nowrap">
                Y (ft)
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-1 mt-16 ml-16 mr-4">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="w-14 sm:w-16 h-14 sm:h-16 border border-blue-300 bg-blue-100"
                />
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-xs sm:text-sm text-gray-600 italic text-center mt-3 px-2">
            The above image is only for visual representation and not to design
            scale.
          </p>
        </motion.div>

        {/* Right: Results */}
        <motion.div
          className="bg-white p-4 sm:p-6 rounded-xl shadow-lg space-y-4 flex flex-col justify-between max-w-xl w-full mx-auto"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {/* Title */}
          <h3 className="text-lg sm:text-xl font-semibold text-blue-600 mb-2 sm:mb-4">
            Total Area Covered
          </h3>

          {/* Sq.M */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Area (Sq.M)
            </label>
            <input
              type="text"
              readOnly
              value={results ? results.areaSqM : ''}
              placeholder="0.00"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-sm sm:text-base"
            />
          </div>

          {/* Sq.Ft */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Area (Sq.Ft)
            </label>
            <input
              type="text"
              readOnly
              value={results ? results.areaSqFt : ''}
              placeholder="0.00"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-sm sm:text-base"
            />
          </div>

          {/* Required Tiles */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Required Tiles
            </label>
            <input
              type="text"
              readOnly
              value={results ? results.tilesNeeded : ''}
              placeholder="0"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-sm sm:text-base"
            />
          </div>

          {/* Total Boxes */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Total Boxes
            </label>
            <input
              type="text"
              readOnly
              value={results ? results.boxes : ''}
              placeholder="0"
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-sm sm:text-base"
            />
          </div>

          {/* Disclaimer */}
          <p className="text-xs sm:text-sm text-red-500 mt-2 font-semibold text-center">
            This is only an approximate calculation.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
