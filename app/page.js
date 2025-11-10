import { Suspense } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Testimonial from './components/Testimonial';
import UseCases from './components/UseCases';
import ProblemSection from './components/ProblemSection';
import ProofSection from './components/ProofSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Suspense fallback={<div style={{ height: '73px' }} />}>
        <Header />
      </Suspense>
      <main>
        <Suspense fallback={null}>
          <HeroSection />
        </Suspense>
        <Testimonial />
        <UseCases />
        <ProofSection />
        <Suspense fallback={null}>
          <ProblemSection />
        </Suspense>
        <Suspense fallback={null}>
          <CTASection />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}