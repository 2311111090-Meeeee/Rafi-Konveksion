/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, About, Catalog, Portfolio, CTA, Footer } from './components/MainLayout';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Catalog />
      <Portfolio />
      <CTA />
      <Footer />
    </div>
  );
}
