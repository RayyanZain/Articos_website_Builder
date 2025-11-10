'use client';

import { useState, useEffect, useRef } from 'react';
import { usePostHog } from 'posthog-js/react';
import { trackEvent } from '../providers/MixpanelProvider';

export default function VideoSection() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const posthog = usePostHog();
  const mountTimeRef = useRef(Date.now());
  const scrollPositionRef = useRef(0);
  const videoId = 'jP_YBrTngJY';
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showModal]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showModal) {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showModal]);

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
      location: 'video_section',
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'video_play',
        video_location: 'video_section',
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
      <section className="bg-[#161616] py-8 sm:py-10 md:py-12 lg:py-16">
        <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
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
    </>
  );
}
