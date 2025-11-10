'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { usePostHog } from 'posthog-js/react';
import { useSearchParams } from 'next/navigation';
import { trackEvent, mixpanel } from '../providers/MixpanelProvider';

export default function CTASection() {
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
      location: 'cta_section',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    });
    trackEvent('CTA Clicked', {
      location: 'cta_section',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth,
      destination: 'platform.articos.com'
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'signup_cta_click',
        button_location: 'cta_section',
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
    <section className="w-full flex justify-center items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 mt-8 sm:mt-12 lg:mt-16 xl:mt-24 mb-8 sm:mb-12 lg:mb-16 xl:mb-24">
      <div className="relative bg-[#0e0e0e] w-full max-w-[1308px] min-h-[400px] sm:min-h-[500px] lg:h-[578px] rounded-[12px] sm:rounded-[16px] lg:rounded-[19px] flex justify-center items-center p-[8px] sm:p-[10px] gap-[10px] overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 pointer-events-none">
        {/* Top right ellipse - yellow blur effect */}
        <div className="absolute top-0 right-0 transform translate-x-[30px] sm:translate-x-[50px] lg:translate-x-[70px] -translate-y-[15px] sm:-translate-y-[20px] lg:-translate-y-[30px] scale-50 sm:scale-75 lg:scale-100">
          <Image src="/Ellipse 3.svg" alt="" width={474} height={514} priority />
        </div>

        {/* CTA1 - Left star (large, centered vertically) */}
        <div className="absolute top-[40px] sm:top-[55px] lg:top-[70px] -left-[30px] sm:-left-[45px] lg:-left-[57px] scale-50 sm:scale-75 lg:scale-100">
          <Image src="/CTA1.svg" alt="" width={249} height={249} />
        </div>

        {/* CTA2 - Bottom right small star */}
        <div className="absolute bottom-[30px] sm:bottom-[45px] lg:bottom-[59px] right-[100px] sm:right-[160px] lg:right-[223px] scale-75 sm:scale-90 lg:scale-100">
          <Image src="/CTA2.svg" alt="" width={49} height={49} />
        </div>

        {/* CTA3 - Top right medium star */}
        <div className="absolute top-[80px] sm:top-[100px] lg:top-[134px] right-[20px] sm:right-[35px] lg:right-[46px] scale-75 sm:scale-90 lg:scale-100">
          <Image src="/CTA3.svg" alt="" width={62} height={62} />
        </div>

        {/* CTA4 - Top left small star */}
        <div className="absolute top-[90px] sm:top-[115px] lg:top-[142px] left-[100px] sm:left-[155px] lg:left-[209px] scale-75 sm:scale-90 lg:scale-100">
          <Image src="/CTA4.svg" alt="" width={44} height={44} />
        </div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-start gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-6 lg:px-0 -mt-2 sm:-mt-4 lg:-mt-6">
          {/* Main heading */}
          <h2 className="text-[28px] sm:text-[36px] md:text-[48px] lg:text-[60px] leading-[32px] sm:leading-[40px] md:leading-[52px] lg:leading-[65px] text-white text-center max-w-full lg:w-[985px] tracking-[-0.3px] sm:tracking-[-0.4px] lg:tracking-[-0.6px] font-extrabold">
            <span>Free</span>{' '}
            <span className="font-semibold text-[#9CA3AF]">to join.</span>{' '}
            <span className="font-semibold text-[#9CA3AF]">No</span>{' '}
            <span>commitment.</span>
          </h2>

          {/* Subheading */}
          <p className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[20px] sm:leading-[24px] md:leading-[27px] lg:leading-[30px] text-[rgba(255,255,255,0.8)] text-center max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[570px] font-normal px-4 sm:px-0">
            Beta access opens this quarter, secure your spot today!
          </p>

          {/* CTA Button and features container */}
          <div className="flex flex-col items-center justify-start gap-[20px] sm:gap-[25px] lg:gap-[30px] mt-2 sm:mt-3 lg:mt-4">
            {/* Button container */}
            <div className="flex items-center justify-center">
              {/* Signup Button container with animated backgrounds */}
              <div className="relative">
                {/* Animated glow effect behind button - Layer 1 */}
                <div
                  className="absolute -z-10"
                  style={{
                    left: 'calc(50% + 5px)',
                    top: '50%',
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <img
                    src="/btn-bg-gif.gif"
                    alt=""
                    className="w-[160px] h-[160px]"
                    style={{
                      filter: 'blur(25px)',
                      transform: 'rotate(52deg)',
                      opacity: 0.4,
                      animation: 'fadeInOut 6s ease-in-out infinite'
                    }}
                  />
                </div>
                {/* Animated glow effect behind button - Layer 2 */}
                <div
                  className="absolute -z-10"
                  style={{
                    left: 'calc(50% + 5px)',
                    top: '50%',
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <img
                    src="/btn-bg-gif.gif"
                    alt=""
                    className="w-[160px] h-[160px]"
                    style={{
                      filter: 'blur(25px)',
                      transform: 'rotate(-30deg)',
                      opacity: 0.4,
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
            </div>

            {/* Features list */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 md:gap-6 lg:gap-[35px] w-full max-w-[832px] mt-2 sm:mt-3 lg:mt-4 px-4 sm:px-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-[#4ADE80] rounded-full opacity-[0.9703]" />
                <span className="text-white text-[0.75rem] sm:text-[0.8125rem] lg:text-[0.875rem] font-normal leading-normal font-sf-pro text-center whitespace-nowrap">Limited to 500 teams</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-[#C084FC] rounded-full opacity-[0.9327]" />
                <span className="text-white text-[0.75rem] sm:text-[0.8125rem] lg:text-[0.875rem] font-normal leading-normal font-sf-pro text-center whitespace-nowrap">No credit card required</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
} 