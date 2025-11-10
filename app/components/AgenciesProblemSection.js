'use client';

import { useEffect, useRef } from 'react';
import { usePostHog } from 'posthog-js/react';
import { useSearchParams } from 'next/navigation';
import { trackEvent, mixpanel } from '../providers/MixpanelProvider';

export default function AgenciesProblemSection() {
  const posthog = usePostHog();
  const mountTimeRef = useRef(Date.now());
  const searchParams = useSearchParams();

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  const handleSignupClick = (e) => {
    const timeOnPage = Math.round((Date.now() - mountTimeRef.current) / 1000);
    const scrollDepth = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    posthog?.capture('signup_cta_clicked', {
      location: 'agencies_problem_section',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    });
    trackEvent('CTA Clicked', {
      location: 'agencies_problem_section',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth,
      destination: 'platform.articos.com'
    });

    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'signup_cta_click',
        button_location: 'agencies_problem_section',
        time_on_page: timeOnPage,
        scroll_depth: scrollDepth,
        destination: 'platform.articos.com',
        timestamp: new Date().toISOString()
      });
    }

    const params = new URLSearchParams();
    searchParams.forEach((value, key) => {
      params.set(key, value);
    });

    if (typeof window !== 'undefined' && mixpanel.__loaded) {
      const distinctId = mixpanel.get_distinct_id();
      if (distinctId) {
        params.set('mp_distinct_id', distinctId);
      }
    }

    const queryString = params.toString();
    const signupUrl = `https://platform.articos.com/auth/login${queryString ? `?${queryString}` : ''}`;

    window.location.href = signupUrl;
  };

  return (
    <>
      <section id="problem" className="bg-[#161616] py-16 lg:py-24 relative overflow-hidden">
        {/* Subtle background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-[#FEA502] opacity-5 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#F7D003] opacity-5 blur-[100px] rounded-full"></div>
        </div>

        <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-[70px] items-center justify-center">

            {/* Left content */}
            <div className="flex flex-col gap-8 lg:gap-10 items-center lg:items-start justify-start w-full lg:w-[650px]">
              {/* Headline with enhanced styling */}
              <div className="flex flex-col gap-6">
                <div className="relative">
                  <h2 className="heading-section">
                    <span className="text-white">
                      Pitch day: Today.
                    </span>
                    <br />
                    <span className="text-secondary">Research ready: next month.</span>
                  </h2>
                </div>

                {/* Body text */}
                <p className="text-body-lg text-muted">
                  You need insights today. Traditional research delivers in 6-8 weeks—after your pitch, after the client decides, after they've already picked the agency that showed up with proof. You defend your pitch with "we believe" instead of "we tested." And when clients push back, you have nothing but gut instinct to fall back on. <span className="text-[#ffa6a6] font-bold">The result? Lost clients.</span>
                </p>
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-6 sm:gap-8 flex-wrap justify-center lg:justify-start">
                <div className="text-center">
                  <div className="text-stat text-white leading-none mb-2">6-8</div>
                  <div className="text-caption text-white/70">Weeks to Research</div>
                </div>
                <div className="h-12 w-px bg-gradient-to-b from-transparent via-[#FEA502] to-transparent"></div>
                <div className="text-center">
                  <div className="text-stat text-[#ffa6a6] leading-none mb-2">0</div>
                  <div className="text-caption text-white/70">Proof at Pitch</div>
                </div>
                <div className="h-12 w-px bg-gradient-to-b from-transparent via-[#FEA502] to-transparent"></div>
                <div className="text-center">
                  <div className="text-stat text-[#ffa6a6] leading-none mb-2">∞</div>
                  <div className="text-caption text-white/70">Lost Opportunities</div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="relative z-20 my-4 sm:my-6 lg:my-8 w-full lg:w-auto flex justify-center lg:justify-start">
                {/* Animated glow effect behind button - Layer 1 */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ zIndex: -1 }}>
                  <img
                    src="/btn-bg-gif.gif"
                    alt=""
                    className="w-[120px] sm:w-[140px] lg:w-[160px] h-[120px] sm:h-[140px] lg:h-[160px]"
                    style={{
                      filter: 'blur(25px)',
                      transform: 'rotate(52deg)',
                      opacity: 0.6,
                      animation: 'fadeInOut 6s ease-in-out infinite'
                    }}
                  />
                </div>
                {/* Animated glow effect behind button - Layer 2 */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ zIndex: -1 }}>
                  <img
                    src="/btn-bg-gif.gif"
                    alt=""
                    className="w-[120px] sm:w-[140px] lg:w-[160px] h-[120px] sm:h-[140px] lg:h-[160px]"
                    style={{
                      filter: 'blur(25px)',
                      transform: 'rotate(-30deg)',
                      opacity: 0.6,
                      animation: 'fadeInOut 6s ease-in-out infinite',
                      animationDelay: '3s'
                    }}
                  />
                </div>
                {/* Signup Button */}
                <button
                  onClick={handleSignupClick}
                  className="relative bg-gradient-to-r from-[#FEA502] to-[#F7D003] text-black font-bold h-[50px] px-8 rounded-full hover:opacity-90 transition-opacity font-sf-pro text-base cursor-pointer flex items-center justify-center">
                  Get Insights in 30 Minutes
                </button>
              </div>
            </div>

            {/* Right card - Agency Pitch Reality */}
            <div className="w-full lg:w-[580px] relative">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FEA502]/20 to-[#F7D003]/20 rounded-2xl blur-xl opacity-50"></div>

              <div className="relative bg-gradient-to-br from-[#1f262b] to-[#161616] rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-[#FEA502]/30 shadow-2xl">
                {/* Header */}
                <div className="text-center mb-6">
                  <h3 className="heading-card text-white mb-2">Agency Pitch Reality</h3>
                  <p className="text-caption text-secondary">What happens while you wait for research</p>
                </div>

                {/* Timeline items */}
                <div className="space-y-6">
                  {/* Week 1-2: Looking for participants */}
                  <div className="relative pl-8 pb-6 border-l-2 border-[#FEA502]/30">
                    <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[#FEA502] ring-4 ring-[#FEA502]/20"></div>
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-inter font-bold text-base sm:text-lg text-white">Week 1-2</h4>
                      <span className="text-xs bg-[#FEA502]/20 text-[#FEA502] px-2 py-1 rounded-full">Recruiting</span>
                    </div>
                    <p className="text-sm text-[#c4c5c5] mb-2">Sending screeners, scheduling interviews, chasing responses</p>
                    <div className="flex items-center gap-2 text-[#ffa6a6] text-sm">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <span className="font-semibold">Competitor books pitch meeting</span>
                    </div>
                  </div>

                  {/* Week 3-4: Scheduling interviews */}
                  <div className="relative pl-8 pb-6 border-l-2 border-[#fab260]/30">
                    <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[#fab260] ring-4 ring-[#fab260]/20"></div>
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-inter font-bold text-base sm:text-lg text-white">Week 3-4</h4>
                      <span className="text-xs bg-[#fab260]/20 text-[#fab260] px-2 py-1 rounded-full">Coordinating</span>
                    </div>
                    <p className="text-sm text-[#c4c5c5] mb-2">Calendar conflicts, time zones, rescheduling no-shows</p>
                    <div className="flex items-center gap-2 text-[#ffa6a6] text-sm">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <span className="font-semibold">Competitor presents with user insights</span>
                    </div>
                  </div>

                  {/* Week 5-6: Conducting research */}
                  <div className="relative pl-8 pb-6 border-l-2 border-[#ffa6a6]/30">
                    <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[#ffa6a6] ring-4 ring-[#ffa6a6]/20"></div>
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-inter font-bold text-base sm:text-lg text-white">Week 5-6</h4>
                      <span className="text-xs bg-[#ffa6a6]/20 text-[#ffa6a6] px-2 py-1 rounded-full">Analyzing</span>
                    </div>
                    <p className="text-sm text-[#c4c5c5] mb-2">Transcribing, analyzing, synthesizing findings</p>
                    <div className="flex items-center gap-2 text-[#ff8888] text-sm font-bold">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <span>Client chose competitor 2 weeks ago</span>
                    </div>
                  </div>
                </div>

                {/* Bottom callout */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="bg-[#ffa6a6]/10 border border-[#ffa6a6]/30 rounded-lg p-4 text-center">
                    <p className="text-[#ffa6a6] font-bold text-sm sm:text-base">
                      Your insights arrive just in time to learn what you could have done differently
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
