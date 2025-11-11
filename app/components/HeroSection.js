'use client';

import { useEffect, useRef, useState } from 'react';
import { usePostHog } from 'posthog-js/react';
import { useSearchParams } from 'next/navigation';
import { trackEvent, mixpanel } from '../providers/MixpanelProvider';

export default function HeroSection() {
  const posthog = usePostHog();
  const mountTimeRef = useRef(Date.now());
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showCalendlyModal, setShowCalendlyModal] = useState(false);
  const scrollPositionRef = useRef(0);
  const videoId = 'jP_YBrTngJY';
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const searchParams = useSearchParams();

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showModal || showCalendlyModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showModal, showCalendlyModal]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        if (showModal) {
          closeModal();
        }
        if (showCalendlyModal) {
          setShowCalendlyModal(false);
        }
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showModal, showCalendlyModal]);

  // Initialize Calendly widget when modal opens
  useEffect(() => {
    if (showCalendlyModal && typeof window !== 'undefined' && window.Calendly) {
      window.Calendly.initInlineWidget({
        url: 'https://calendly.com/shaheer-disrupt/articos',
        parentElement: document.querySelector('.calendly-inline-widget')
      });
    }
  }, [showCalendlyModal]);

  // Listen for Calendly events
  useEffect(() => {
    const handleCalendlyEvent = (e) => {
      // Only process Calendly postMessage events
      if (e.data.event && e.data.event.indexOf('calendly') === 0) {

        // MAIN EVENT: User completes booking
        if (e.data.event === 'calendly.event_scheduled') {
          console.log('📅 Demo Scheduled!', e.data.payload);

          // PostHog tracking
          posthog?.capture('calendly_event_scheduled', {
            location: 'hero',
            calendly_event_uri: e.data.payload?.event?.uri,
            calendly_invitee_uri: e.data.payload?.invitee?.uri
          });

          // Mixpanel tracking
          trackEvent('calendly_event_scheduled', {
            location: 'hero',
            calendly_url: 'calendly.com/shaheer-disrupt/articos',
            calendly_event_uri: e.data.payload?.event?.uri,
            calendly_invitee_uri: e.data.payload?.invitee?.uri
          });

          // GA4 tracking via GTM dataLayer
          if (typeof window !== 'undefined') {
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'calendly_event_scheduled',
              calendly_event_uri: e.data.payload?.event?.uri,
              calendly_invitee_uri: e.data.payload?.invitee?.uri,
              location: 'hero',
              timestamp: new Date().toISOString()
            });
          }
        }

        // User selects date/time
        if (e.data.event === 'calendly.date_and_time_selected') {
          console.log('📅 Date and Time Selected');

          posthog?.capture('calendly_date_selected', { location: 'hero' });
          trackEvent('calendly_date_selected', { location: 'hero' });

          if (typeof window !== 'undefined') {
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'calendly_date_selected',
              location: 'hero',
              timestamp: new Date().toISOString()
            });
          }
        }
      }
    };

    // Add event listener
    window.addEventListener('message', handleCalendlyEvent);

    // Cleanup
    return () => {
      window.removeEventListener('message', handleCalendlyEvent);
    };
  }, [posthog]);

  const handleSignupClick = (e) => {
    const timeOnPage = Math.round((Date.now() - mountTimeRef.current) / 1000);
    const scrollDepth = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    posthog?.capture('signup_cta_clicked', {
      location: 'hero',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    });
    trackEvent('CTA Clicked', {
      location: 'hero',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth,
      destination: 'platform.articos.com'
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'signup_cta_click',
        button_location: 'hero',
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

  const handleDemoClick = (e) => {
    e.preventDefault();

    const timeOnPage = Math.round((Date.now() - mountTimeRef.current) / 1000);
    const scrollDepth = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    console.log('📅 Demo CTA Clicked - Capturing event');

    // PostHog tracking
    posthog?.capture('demo_cta_clicked', {
      location: 'hero',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth,
      destination: 'calendly.com'
    });

    // Mixpanel tracking
    trackEvent('Demo CTA Clicked', {
      location: 'hero',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth,
      destination: 'calendly.com/shaheer-disrupt/articos',
      cta_type: 'book_demo'
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'demo_booking_click',
        button_location: 'hero',
        time_on_page: timeOnPage,
        scroll_depth: scrollDepth,
        destination_url: 'calendly.com/shaheer-disrupt/articos',
        timestamp: new Date().toISOString()
      });
      console.log('✅ Event pushed to GTM dataLayer');
    }

    console.log('🚀 Opening Calendly modal');

    // Open Calendly modal
    setShowCalendlyModal(true);
  };

  const loadVideo = () => {
    // Calculate analytics data
    const timeOnPage = Math.round((Date.now() - mountTimeRef.current) / 1000);
    const scrollDepth = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    const eventData = {
      video_id: videoId,
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    };

    console.log('🎬 Video Play Clicked - Capturing event:', eventData);
    console.log('🎬 PostHog instance available:', !!posthog);

    // Track video play click
    if (posthog) {
      posthog.capture('video_play_clicked', eventData);
      console.log('✅ Event sent to PostHog');
    } else {
      console.error('❌ PostHog not available!');
    }

    // Mixpanel tracking
    trackEvent('Video Play Clicked', {
      video_id: videoId,
      location: 'hero',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'video_play',
        video_location: 'hero',
        video_id: videoId,
        time_on_page: timeOnPage,
        scroll_depth: scrollDepth,
        timestamp: new Date().toISOString()
      });
      console.log('✅ Video play event pushed to GTM dataLayer');
    }

    setIsVideoLoaded(true);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setIsVideoLoaded(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      loadVideo();
    }
  };

  return (
    <>
    <section className="relative text-white overflow-visible pt-[60px] sm:pt-[65px] md:pt-[73px] bg-[#161616]">
      {/* Background video with proper opacity */}
      <div className="absolute inset-0 z-0" style={{ backgroundColor: '#161616' }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 object-cover"
          style={{
            width: '100%',
            height: '100%',
            opacity: 0.05,
            backgroundColor: '#161616'
          }}
        >
          <source src="/hero-background.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Subtle semi-circular yellowish glow at the top of hero section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none z-[1] w-full">
        <div
          className="w-full max-w-[600px] sm:max-w-[800px] lg:max-w-[1200px] mx-auto h-[100px] sm:h-[120px] lg:h-[150px]"
          style={{
            background: 'radial-gradient(ellipse at top center, rgba(254, 165, 2, 0.08) 0%, rgba(247, 208, 3, 0.05) 40%, transparent 80%)',
            filter: 'blur(40px)',
            clipPath: 'ellipse(100% 100% at 50% 100%)'
          }}
        />
      </div>

      {/* Very subtle yellow glows on left and right sides near bottom */}
      <div className="absolute bottom-[10%] left-0 pointer-events-none z-[1] hidden sm:block">
        <div
          className="w-[150px] sm:w-[200px] lg:w-[250px] h-[150px] sm:h-[200px] lg:h-[250px]"
          style={{
            background: 'radial-gradient(circle, rgba(254, 165, 2, 0.03) 0%, rgba(247, 208, 3, 0.02) 40%, transparent 60%)',
            filter: 'blur(90px)',
            transform: 'translateX(-50%)'
          }}
        />
      </div>
      <div className="absolute bottom-[10%] right-0 pointer-events-none z-[1] hidden sm:block">
        <div
          className="w-[150px] sm:w-[200px] lg:w-[250px] h-[150px] sm:h-[200px] lg:h-[250px]"
          style={{
            background: 'radial-gradient(circle, rgba(254, 165, 2, 0.03) 0%, rgba(247, 208, 3, 0.02) 40%, transparent 60%)',
            filter: 'blur(90px)',
            transform: 'translateX(50%)'
          }}
        />
      </div>

      {/* Vector decorations - from Figma design */}
      <div className="absolute inset-0 pointer-events-none z-[2]">
        {/* Vector 1 - smaller */}
        <img
          src="/Vector.svg"
          alt=""
          className="absolute top-[30%] right-[25%] w-[1.5625rem] h-[1.5625rem] flex-shrink-0"
        />

        {/* Vector 2 - bigger */}
        <img
          src="/Vector.svg"
          alt=""
          className="absolute top-[25%] left-[30%] w-[1.9375rem] h-[1.9375rem] flex-shrink-0"
        />

        {/* Vector 3 - smaller */}
        <img
          src="/Vector.svg"
          alt=""
          className="absolute bottom-[20%] left-[10%] w-[1.5625rem] h-[1.5625rem] flex-shrink-0"
        />
      </div>

      {/* Main content - centered */}
      <div className="relative z-10 w-full max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0 text-center pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36">
        {/* Beta badge */}
        <div className="inline-flex items-center bg-[#FEA502]/10 rounded-full px-3 sm:px-5 py-1.5 sm:py-2 mb-3 sm:mb-5">
          <span className="text-[#FEA502] text-[0.75rem] sm:text-[0.875rem] font-normal leading-normal font-inter text-center">Now in Beta</span>
        </div>

        {/* Main heading */}
        <h1 className="text-[1.5rem] xs:text-[1.875rem] sm:text-[2.25rem] md:text-[3rem] lg:text-[4rem] xl:text-[4.5rem] 2xl:text-[5rem] font-medium leading-[1.8rem] xs:leading-[2.25rem] sm:leading-[2.75rem] md:leading-[3.5rem] lg:leading-[4.5rem] xl:leading-[5rem] 2xl:leading-[5.5rem] tracking-[-0.02em] mb-3 sm:mb-4 md:mb-5 font-manrope text-center px-4">
          <span className="text-[#9CA3AF]">Build with</span>{' '}
          <span className="text-white font-extrabold">evidence,</span>
          <br />
          <span className="text-[#9CA3AF]">not</span>{' '}
          <span className="text-white font-extrabold">hope</span>
        </h1>

        {/* Subheading */}
        <p className="text-[0.875rem] xs:text-[0.9375rem] sm:text-[1.0625rem] md:text-[1.25rem] lg:text-[1.375rem] xl:text-[1.5rem] text-white max-w-[280px] xs:max-w-[340px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[682px] mx-auto mb-5 sm:mb-6 lg:mb-7 leading-[1.3] sm:leading-[1.5] md:leading-[1.6] font-normal font-manrope text-center px-4 sm:px-6 lg:px-0">
          Articos is the AI-first user testing and research platform that delivers human-like insights in 30 minutes - powered by virtual users. No recruitment, no delays.
        </p>

        {/* CTA Button and features */}
        <div className="flex flex-col items-center gap-4 sm:gap-6 mb-8 sm:mb-12 md:mb-16 lg:mb-20">
          {/* Button container */}
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            {/* Signup Button container with animated backgrounds */}
            <div className="relative">
              {/* Animated glow effect behind button - Layer 1 */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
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
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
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

            {/* Book a Demo Button */}
            <a
              href="https://calendly.com/shaheer-disrupt/articos"
              onClick={handleDemoClick}
              className="relative bg-transparent border-2 border-white text-white font-bold h-[50px] w-[160px] rounded-full hover:bg-white/10 transition-all font-sf-pro text-base cursor-pointer flex items-center justify-center">
              Book a Demo
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-5 md:gap-7">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-green-400 rounded-full opacity-[0.97] flex-shrink-0" />
              <span className="text-white text-[0.6875rem] sm:text-[0.8125rem] md:text-[0.875rem] font-normal leading-normal font-sf-pro text-center">Limited to 500 teams</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-purple-400 rounded-full opacity-[0.93] flex-shrink-0" />
              <span className="text-white text-[0.6875rem] sm:text-[0.8125rem] md:text-[0.875rem] font-normal leading-normal font-sf-pro text-center">No credit card required</span>
            </div>
          </div>
        </div>

      </div>

      {/* Video Player Section - Inside hero section */}
      <div className="relative z-10 w-full max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0 mt-16 sm:mt-20 md:mt-24 lg:mt-32">
          {/* Browser/Window Mockup Container - Like Tezi.ai */}
          <div className="w-full">
            {/* Outer container with background image and rounded corners - acts as border */}
            <div
              className="relative rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl pt-6 px-6 sm:pt-8 sm:px-8 md:pt-10 md:px-10 lg:pt-12 lg:px-12"
              style={{
                backgroundImage: 'url(/tab.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Video Container - full width at bottom, border on top and sides */}
              <div className="relative w-full bg-white rounded-t-xl sm:rounded-t-2xl overflow-hidden" style={{ paddingBottom: '56.25%' }}>
                {!showModal ? (
                  // Video thumbnail with simple play button
                  <div
                    className="absolute top-0 left-0 w-full h-full cursor-pointer group"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      loadVideo();
                    }}
                    onKeyPress={handleKeyPress}
                    role="button"
                    tabIndex={0}
                    aria-label="Play video"
                  >
                    {/* Video Thumbnail */}
                    <img
                      src={thumbnailUrl}
                      alt="Video thumbnail"
                      className="absolute top-0 left-0 w-full h-full object-cover"
                    />

                    {/* YouTube Style Play Button with gradient theme */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg
                        className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 transition-opacity cursor-pointer"
                        viewBox="0 0 68 48"
                        fill="none"
                      >
                        <defs>
                          <linearGradient id="buttonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{ stopColor: '#FEA502', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#F7D003', stopOpacity: 1 }} />
                          </linearGradient>
                        </defs>
                        {/* YouTube button background with gradient */}
                        <path
                          d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z"
                          fill="url(#buttonGradient)"
                          className="group-hover:opacity-90"
                        />
                        {/* Play triangle */}
                        <path d="M 45,24 27,14 27,34" className="fill-black" />
                      </svg>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
      </div>
    </section>

      {/* Video Modal Lightbox - Like Tezi.ai */}
      {showModal && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/40 p-4 sm:p-6"
          style={{ top: 0, left: 0, right: 0, bottom: 0 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          {/* Video Container - Larger frame on mobile */}
          <div className="w-full max-w-[95vw] sm:max-w-[90vw] lg:max-w-[80vw]">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="Articos Demo Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* Close Button at bottom with circle background */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeModal();
            }}
            className="mt-8 w-12 h-12 flex-shrink-0 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all cursor-pointer"
            aria-label="Close video"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Calendly Modal */}
      {showCalendlyModal && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
          style={{ top: 0, left: 0, right: 0, bottom: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowCalendlyModal(false);
            }
          }}
        >
          {/* Calendly Container */}
          <div className="w-full max-w-[95vw] sm:max-w-[90vw] lg:max-w-[1000px] bg-white rounded-xl overflow-hidden shadow-2xl">
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/shaheer-disrupt/articos"
              style={{ minWidth: '320px', height: '700px' }}
            ></div>
          </div>

          {/* Close Button at bottom with circle background */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowCalendlyModal(false);
            }}
            className="mt-8 w-12 h-12 flex-shrink-0 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all cursor-pointer"
            aria-label="Close Calendly"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}
    </>
  );
} 