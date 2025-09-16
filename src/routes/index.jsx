import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';
import Home from '../components/home';
import About from '../components/about';
import Export from '../components/export';
import Utilities from '../components/utilities';
import Blog from '../components/blog';
import Contact from '../components/contact';
import Collection from '../components/collection';
import TechnicalSpecification from '../components/utilities/TechnicalSpecification';
import PackingDetails from '../components/utilities/PackingDetails';
import TileCalculator from '../components/utilities/TileCalculator';

const RouterEntry = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/export" element={<Export />} />
          <Route path="/utilities" element={<Utilities />}>
            <Route path="tile-calculator" element={<TileCalculator />} />
            <Route
              path="technical-specification"
              element={<TechnicalSpecification />}
            />
            <Route path="packing-details" element={<PackingDetails />} />
          </Route>
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default RouterEntry;
