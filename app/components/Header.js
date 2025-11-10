'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { usePostHog } from 'posthog-js/react';
import { useSearchParams } from 'next/navigation';
import { trackEvent, mixpanel } from '../providers/MixpanelProvider';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const posthog = usePostHog();
  const searchParams = useSearchParams();

  const handleSignupClick = (e, device) => {
    // Track the click
    posthog?.capture('signup_cta_clicked', {
      location: 'header',
      device: device
    });
    trackEvent('CTA Clicked', {
      location: 'header',
      device: device,
      destination: 'platform.articos.com'
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'signup_cta_click',
        button_location: device === 'desktop' ? 'header_desktop' : 'header_mobile',
        device: device,
        destination: 'platform.articos.com',
        timestamp: new Date().toISOString()
      });
    }

    // Build URL at click time (when Mixpanel is loaded)
    const params = new URLSearchParams();

    // Append all current page query parameters
    searchParams.forEach((value, key) => {
      params.set(key, value);
    });

    // Add Mixpanel distinct_id for cross-domain tracking
    if (typeof window !== 'undefined' && mixpanel.__loaded) {
      const distinctId = mixpanel.get_distinct_id();
      if (distinctId) {
        params.set('mp_distinct_id', distinctId);
        console.log('🔗 Adding Mixpanel distinct_id to signup URL:', distinctId);
      } else {
        console.warn('⚠️ Mixpanel loaded but no distinct_id found');
      }
    } else {
      console.warn('⚠️ Mixpanel not loaded yet');
    }

    const queryString = params.toString();
    const signupUrl = `https://platform.articos.com/auth/login${queryString ? `?${queryString}` : ''}`;

    console.log('🚀 Redirecting to:', signupUrl);

    // Navigate to platform
    window.location.href = signupUrl;
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      const device = mobileMenuOpen ? 'mobile' : 'desktop';

      // Track navigation click
      posthog?.capture('navigation_clicked', {
        section: sectionId,
        from: 'header',
        device: device
      });
      trackEvent('Navigation Clicked', {
        section: sectionId,
        from: 'header',
        device: device
      });

      // GA4 tracking via GTM dataLayer
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'navigation_click',
          section: sectionId,
          from: 'header',
          device: device,
          timestamp: new Date().toISOString()
        });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/[0.01] backdrop-blur-[142px] border-b border-white/20">
      <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        <div className="flex items-center justify-between h-[60px] sm:h-[65px] md:h-[73px]">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/full-white.png"
              alt="Articos"
              width={136}
              height={33}
              className="w-[90px] sm:w-[110px] md:w-[125px] lg:w-[136px] h-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('use-cases')}
              className="text-white hover:opacity-80 transition-opacity text-base font-medium leading-6 font-manrope cursor-pointer"
            >
              Use Cases
            </button>
            <button
              onClick={() => scrollToSection('problem')}
              className="text-white hover:opacity-80 transition-opacity text-base font-medium leading-6 font-manrope cursor-pointer"
            >
              The Problem
            </button>
            <button
              onClick={(e) => handleSignupClick(e, 'desktop')}
              className="relative bg-gradient-to-r from-[#FEA502] to-[#F7D003] text-black font-bold h-[45px] w-[130px] rounded-full hover:opacity-90 transition-opacity font-sf-pro text-base cursor-pointer flex items-center justify-center">
              Try Free
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('use-cases')}
                className="text-white hover:opacity-80 transition-opacity text-base font-medium leading-6 text-left font-manrope cursor-pointer"
              >
                Use Cases
              </button>
              <button
                onClick={() => scrollToSection('problem')}
                className="text-white hover:opacity-80 transition-opacity text-base font-medium leading-6 text-left font-manrope cursor-pointer"
              >
                The Problem
              </button>
              <button
                onClick={(e) => handleSignupClick(e, 'mobile')}
                className="relative bg-gradient-to-r from-[#FEA502] to-[#F7D003] text-black font-bold h-[45px] w-full rounded-full hover:opacity-90 transition-opacity font-sf-pro text-base cursor-pointer flex items-center justify-center">
                Try Free
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
    </>
  );
}