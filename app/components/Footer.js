'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { usePostHog } from 'posthog-js/react';

export default function Footer() {
  const posthog = usePostHog();
  const mountTimeRef = useRef(Date.now());

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  const handleSocialClick = (platform, url) => {
    const timeOnPage = Math.round((Date.now() - mountTimeRef.current) / 1000);
    const scrollDepth = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    posthog?.capture('social_link_clicked', {
      platform: platform,
      location: 'footer',
      url: url,
      time_on_page: timeOnPage,
      scroll_depth: scrollDepth
    });
  };

  return (
    <footer className="relative bg-black overflow-hidden w-full">
      {/* Background blur effect - responsive */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-[100px] sm:-bottom-[150px] lg:-bottom-[200px] w-[300px] sm:w-[600px] lg:w-[1000px] h-[250px] sm:h-[350px] lg:h-[500px] pointer-events-none">
        <div
          className="w-full h-full rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(254, 165, 2, 0.12) 0%, rgba(247, 208, 3, 0.08) 40%, transparent 75%)',
            filter: 'blur(110px)'
          }}
        />
      </div>

      {/* Main container - responsive padding and max-width */}
      <div className="relative mx-auto max-w-[1308px] px-4 sm:px-6 lg:px-8 xl:px-0">
        <div className="relative py-8 sm:py-10 md:py-12 lg:py-[45px]">

          {/* Main content grid - mobile stacked, desktop side-by-side */}
          <div className="flex flex-col space-y-8 lg:space-y-0">

            {/* Top section - Logo, description, and social links */}
            <div className="flex flex-col lg:flex-row lg:justify-between">

              {/* Left section - Logo and description */}
              <div className="flex flex-col space-y-4 lg:space-y-8 max-w-full lg:max-w-[604px]">
                {/* Logo */}
                <div className="flex items-center justify-center sm:justify-start">
                  <Image
                    src="/full-white.png"
                    alt="Articos"
                    width={136}
                    height={33}
                    className="w-[100px] sm:w-[120px] md:w-[130px] lg:w-[136px] h-auto mix-blend-luminosity"
                  />
                </div>

                {/* Description - responsive text size and spacing */}
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed lg:leading-[26px] font-normal text-center sm:text-left font-sf-pro">
                  Continuous product research platform that gives teams always-available, human-like users for instant insights.
                </p>
              </div>

              {/* Right section - Social links */}
              <div className="flex justify-center sm:justify-start lg:justify-end gap-3 sm:gap-4 mt-6 lg:mt-0">
                {/* Twitter/X */}
                <a
                  href="https://x.com/Articoshq"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleSocialClick('twitter', 'https://x.com/Articoshq')}
                  className="w-10 h-10 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  aria-label="Twitter"
                >
                  <Image
                    src="/prime_twitter.svg"
                    alt="Twitter"
                    width={16}
                    height={16}
                    className="text-white"
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/articoshq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleSocialClick('linkedin', 'https://www.linkedin.com/company/articoshq/')}
                  className="w-10 h-10 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Image
                    src="/linkedin.svg"
                    alt="LinkedIn"
                    width={16}
                    height={16}
                    className="text-white"
                  />
                </a>

                {/* Slack */}
                <a
                  href="https://articosworkspace.slack.com/join/shared_invite/zt-3e26w5z5w-J5_lfX7AWCMI_oE2b~t6EQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleSocialClick('slack', 'https://articosworkspace.slack.com/join/shared_invite/zt-3e26w5z5w-J5_lfX7AWCMI_oE2b~t6EQ')}
                  className="w-10 h-10 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  aria-label="Slack"
                >
                  <Image
                    src="/slack.svg"
                    alt="Slack"
                    width={16}
                    height={16}
                    className="text-white"
                  />
                </a>
              </div>
            </div>

            {/* Divider - full width on all screens */}
            <div className="pt-6 sm:pt-8 lg:pt-10">
              <div className="border-t border-gray-800 w-full"></div>
            </div>

            {/* Copyright - centered on mobile, right-aligned on desktop */}
            <div className="pt-4 sm:pt-6">
              <p className="text-gray-400 text-xs sm:text-sm text-center lg:text-right font-sf-pro font-normal">
                © 2025 Articos. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 