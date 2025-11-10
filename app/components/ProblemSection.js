'use client';

import { useEffect, useRef } from 'react';
import { usePostHog } from 'posthog-js/react';
import { useSearchParams } from 'next/navigation';
import { trackEvent, mixpanel } from '../providers/MixpanelProvider';

export default function ProblemSection() {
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
      location: 'problem_section',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    });
    trackEvent('CTA Clicked', {
      location: 'problem_section',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth,
      destination: 'platform.articos.com'
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'signup_cta_click',
        button_location: 'problem_section',
        time_on_page: timeOnPage,
        scroll_depth: scrollDepth,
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

  return (
    <>
    <section id="problem" className="bg-[#161616] py-12 lg:py-20">
      <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* Research today is broken section */}
        <div className="flex flex-col lg:flex-row gap-12 sm:gap-16 md:gap-14 lg:gap-[70px] items-center justify-center overflow-visible">
          {/* Left content */}
          <div className="flex flex-col gap-[42px] items-center lg:items-start justify-start w-full lg:w-[719px] overflow-visible">
            {/* Section header */}
            <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-7 items-start justify-start w-full lg:w-[568px]">
              <h2 className="heading-section">
                <span className="text-white">Research</span>
                <span className="text-secondary"> today is </span>
                <span className="text-white">broken</span>
              </h2>
              <p className="text-body-lg text-muted">
                Recruiting and scheduling participants takes weeks, costs thousands, and often yields the wrong users. By the time you get insights, the development sprint has already moved on - forcing teams to rely on gut instinct instead of real evidence. The result? Delays, wasted budget, and blind bets.
              </p>
            </div>

            {/* Button container with animated backgrounds */}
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
                className="relative bg-gradient-to-r from-[#FEA502] to-[#F7D003] text-black font-bold h-[50px] w-[140px] rounded-full hover:opacity-90 transition-opacity font-sf-pro text-base cursor-pointer flex items-center justify-center">
                Start Free
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-4 md:gap-6 lg:gap-[27px] w-full sm:w-auto">
              {/* 3-6 Weeks to Recruit */}
              <div className="flex flex-col items-center">
                <div className="text-stat text-white text-center">3–6</div>
                <div className="text-stat-label text-center mt-2 sm:mt-6 md:mt-8 lg:mt-10">Weeks to Recruit</div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block h-[40px] md:h-[48px] lg:h-[53px] w-[2px] sm:w-[2.5px] lg:w-[3px] bg-gradient-to-b from-[#fea502] to-[rgba(247,208,3,0.2)] rounded-[20px]" />

              {/* $5k+ Per Study */}
              <div className="flex flex-col items-center">
                <div className="text-stat text-white text-center">$5k+</div>
                <div className="text-stat-label text-center mt-2 sm:mt-6 md:mt-8 lg:mt-10">Per Study</div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block h-[40px] md:h-[48px] lg:h-[53px] w-[2px] sm:w-[2.5px] lg:w-[3px] bg-gradient-to-b from-[#fea502] to-[rgba(247,208,3,0.2)] rounded-[20px]" />

              {/* 40% Wrong Users */}
              <div className="flex flex-col items-center">
                <div className="text-stat text-white text-center">40%</div>
                <div className="text-stat-label text-center mt-2 sm:mt-6 md:mt-8 lg:mt-10">Wrong Users</div>
              </div>
            </div>
          </div>

          {/* Right card - Traditional Research Process */}
          <div className="w-full lg:w-[620px] relative">
            <div className="bg-[#1f262b] rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] p-4 sm:p-6 md:p-8 lg:p-10 border border-[rgba(247,208,3,0.2)] shadow-[0px_4px_150px_0px_rgba(247,208,3,0.15)] flex flex-col gap-3 sm:gap-4 lg:gap-5">
              {/* Card header */}
              <div className="text-center">
                <h3 className="heading-card text-white text-center mb-1 sm:mb-1.5 lg:mb-2">Traditional Research Process</h3>
                <p className="text-caption text-white text-center font-semibold">Too slow for modern development</p>
              </div>

              {/* Timeline */}
              <div className="relative pl-[30px] sm:pl-[35px] md:pl-[40px] lg:pl-[45px]">
                {/* Timeline lines */}
                <div className="absolute left-[10px] sm:left-[12px] lg:left-[14px] top-0 bottom-0 w-0.5 bg-[#f7d003] rounded-full" />
                <div className="absolute left-[9px] sm:left-[11px] lg:left-[13px] top-[1px] w-0.5 sm:w-0.75 lg:w-1 h-16 sm:h-20 lg:h-24 bg-[#fea502] rounded-full" />

                {/* Recruit */}
                <div className="mb-6 sm:mb-8 md:mb-10 lg:mb-[55px]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h4 className="font-inter font-bold text-[1rem] sm:text-[1.125rem] lg:text-[1.25rem] text-white leading-[1.4rem] sm:leading-[1.6rem] lg:leading-[1.75rem]">Recruit</h4>
                    <div className="flex items-center gap-1 sm:gap-1.5 text-[#fea502]">
                      <img src="/Clock.svg" alt="" className="w-3 sm:w-3.5 lg:w-4 h-3 sm:h-3.5 lg:h-4" />
                      <span className="font-inter font-semibold text-[0.75rem] sm:text-[0.875rem] lg:text-[1rem] leading-[1.2rem] sm:leading-[1.4rem] lg:leading-[1.5rem]">2–4 weeks</span>
                    </div>
                  </div>
                  <p className="font-manrope font-normal text-[0.75rem] sm:text-[0.875rem] lg:text-[0.93594rem] text-[#c4c5c5] leading-[1.2rem] sm:leading-[1.4rem] lg:leading-normal mb-2 sm:mb-3 lg:mb-4">
                    Finding the right participants through endless emails and phone calls
                  </p>
                  <div className="flex items-start sm:items-center gap-1 sm:gap-1.5 text-[#ffa6a6]">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 sm:w-4.5 lg:w-5 h-4 sm:h-4.5 lg:h-5 flex-shrink-0">
                      <path d="M10 2L18 17H2L10 2Z" fill="#FFA6A6"/>
                      <path d="M10 7V11" stroke="black" strokeWidth="1.8" strokeLinecap="round"/>
                      <circle cx="10" cy="14" r="1" fill="black"/>
                    </svg>
                    <span className="font-manrope font-extrabold text-[0.75rem] sm:text-[0.875rem] lg:text-[1rem] leading-[1rem] sm:leading-[1.125rem] lg:leading-[1.25rem]">Sprint deadline approaching...</span>
                  </div>
                </div>

                {/* Schedule */}
                <div className="mb-6 sm:mb-8 md:mb-10 lg:mb-[47px]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h4 className="font-inter font-bold text-[1rem] sm:text-[1.125rem] lg:text-[1.25rem] text-white leading-[1.4rem] sm:leading-[1.6rem] lg:leading-[1.75rem]">Schedule</h4>
                    <div className="flex items-center gap-1 sm:gap-1.5 text-[#fea502]">
                      <img src="/Clock.svg" alt="" className="w-3 sm:w-3.5 lg:w-4 h-3 sm:h-3.5 lg:h-4" />
                      <span className="font-inter font-semibold text-[0.75rem] sm:text-[0.875rem] lg:text-[1rem] leading-[1.2rem] sm:leading-[1.4rem] lg:leading-[1.5rem]">1–2 weeks</span>
                    </div>
                  </div>
                  <p className="font-manrope font-normal text-[0.75rem] sm:text-[0.875rem] lg:text-[0.93594rem] text-[#c4c5c5] leading-[1.2rem] sm:leading-[1.4rem] lg:leading-normal mb-3 sm:mb-4 lg:mb-5">
                    Coordinating calendars across time zones and availability conflicts
                  </p>
                  {/* Schedule bars */}
                  <div className="flex gap-1 sm:gap-1.5 lg:gap-2 mb-3 sm:mb-4 lg:mb-5">
                    <div className="h-[8px] sm:h-[10px] lg:h-[11px] flex-1 max-w-[60px] sm:max-w-[80px] md:max-w-[90px] lg:max-w-[104px] bg-[rgba(254,178,39,0.3)] rounded-[3px] lg:rounded-[4px]" />
                    <div className="h-[8px] sm:h-[10px] lg:h-[11px] flex-1 max-w-[60px] sm:max-w-[80px] md:max-w-[90px] lg:max-w-[103px] bg-[rgba(254,178,39,0.3)] rounded-[3px] lg:rounded-[4px]" />
                    <div className="h-[8px] sm:h-[10px] lg:h-[11px] flex-1 max-w-[60px] sm:max-w-[80px] md:max-w-[90px] lg:max-w-[104px] bg-[#fea502] rounded-[3px] lg:rounded-[4px]" />
                    <div className="h-[8px] sm:h-[10px] lg:h-[11px] flex-1 max-w-[60px] sm:max-w-[80px] md:max-w-[90px] lg:max-w-[103px] bg-[rgba(254,178,39,0.3)] rounded-[3px] lg:rounded-[4px]" />
                  </div>
                  <p className="font-manrope font-extrabold text-[0.75rem] sm:text-[0.875rem] lg:text-[1rem] text-[#ffa6a6] leading-[1rem] sm:leading-[1.125rem] lg:leading-[1.25rem]">
                    Multiple reschedules and no-shows
                  </p>
                </div>

                {/* Analyze */}
                <div className="mb-4 sm:mb-5 lg:mb-[20px]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h4 className="font-inter font-bold text-[1rem] sm:text-[1.125rem] lg:text-[1.25rem] text-white leading-[1.4rem] sm:leading-[1.6rem] lg:leading-[1.75rem]">Analyze</h4>
                    <div className="flex items-center gap-1 sm:gap-1.5 text-[#ffa6a6]">
                      <img src="/Cross.svg" alt="" className="w-3 sm:w-3.5 lg:w-4 h-3 sm:h-3.5 lg:h-4" />
                      <span className="font-inter font-semibold text-[0.75rem] sm:text-[0.875rem] lg:text-[1rem] text-[#ffa6a6] leading-[1.2rem] sm:leading-[1.4rem] lg:leading-[1.5rem]">Sprint Over</span>
                    </div>
                  </div>
                  <p className="font-manrope font-normal text-[0.75rem] sm:text-[0.875rem] lg:text-[0.93594rem] text-[#c4c5c5] leading-[1.2rem] sm:leading-[1.4rem] lg:leading-normal">
                    Finally getting insights when it's too late to implement
                  </p>
                </div>

                {/* Bottom text */}
                <div>
                  <p className="font-manrope font-extrabold text-[0.75rem] sm:text-[0.875rem] lg:text-[1rem] text-[#ffa6a6] leading-[1rem] sm:leading-[1.125rem] lg:leading-[1.25rem] mb-0.5 sm:mb-0.75 lg:mb-1">
                    6-8 weeks average research cycle
                  </p>
                  <p className="font-manrope font-bold text-[0.625rem] sm:text-[0.75rem] lg:text-[0.875rem] text-[#ffa6a6] leading-[0.875rem] sm:leading-[1rem] lg:leading-normal">
                    vs. 2-week sprint cycles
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