/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import FeaturedVideo from './components/FeaturedVideo';
import VideoGrid from './components/VideoGrid';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <FeaturedVideo />
        <VideoGrid />
      </main>
      <Footer />
    </div>
  );
}
