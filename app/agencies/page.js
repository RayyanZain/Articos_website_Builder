import { Suspense } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AgenciesHeroSection from '../components/AgenciesHeroSection';
import VideoSection from '../components/VideoSection';
import AgenciesProblemSection from '../components/AgenciesProblemSection';
import AgenciesHowItWorks from '../components/AgenciesHowItWorks';
import AgenciesUseCases from '../components/AgenciesUseCases';

export const metadata = {
  title: 'Articos for Agencies | Pitch with proof, not promises',
  description: 'Run user research and get insights in 30 minutes. Powered by virtual users. For agencies that want to stand out.',
  openGraph: {
    title: 'Articos for Agencies | Pitch with proof, not promises',
    description: 'Run user research and get insights in 30 minutes. Powered by virtual users. For agencies that want to stand out.',
    type: 'website',
  },
};

export const dynamic = 'force-dynamic';

export default function AgenciesPage() {
  return (
    <>
      <Suspense fallback={<div style={{ height: '73px' }} />}>
        <Header />
      </Suspense>
      <main>
        <Suspense fallback={null}>
          <AgenciesHeroSection />
        </Suspense>
        <VideoSection />
        <AgenciesProblemSection />
        <AgenciesHowItWorks />
        <AgenciesUseCases />
      </main>
      <Footer />
    </>
  );
}
