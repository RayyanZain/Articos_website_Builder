'use client';

import posthog from 'posthog-js';
import { PostHogProvider as PHProvider } from 'posthog-js/react';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

if (typeof window !== 'undefined') {
  const phKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const phHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

  console.log('🔧 PostHog Init Check:');
  console.log('  - Window available:', typeof window !== 'undefined');
  console.log('  - Key exists:', !!phKey);
  console.log('  - Key value:', phKey);
  console.log('  - Host exists:', !!phHost);
  console.log('  - Host value:', phHost);

  if (!phKey) {
    console.error('❌ POSTHOG KEY IS MISSING! Events will NOT be tracked!');
    console.error('Make sure NEXT_PUBLIC_POSTHOG_KEY is in .env.local');
  }

  if (!phHost) {
    console.error('❌ POSTHOG HOST IS MISSING! Events will NOT be tracked!');
    console.error('Make sure NEXT_PUBLIC_POSTHOG_HOST is in .env.local');
  }

  if (phKey && phHost) {
    console.log('✅ Initializing PostHog with key and host');
    posthog.init(phKey, {
      api_host: 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: false, // We'll manually track pageviews for better control
      capture_pageleave: true, // Track when users leave
      disable_session_recording: process.env.NODE_ENV === 'development', // Disable in dev to reduce errors
      // REAL-TIME EVENT TRACKING - No batching!
      batch_size: 1, // Send events immediately, one at a time
      batch_interval_ms: 0, // Don't wait to batch events
      autocapture: {
        dom_event_allowlist: ['click', 'submit', 'change'], // Track these DOM events
        element_allowlist: ['button', 'input', 'select', 'textarea', 'a'], // Track these elements
        css_selector_allowlist: [
          '[data-track]', // Elements with data-track attribute
          '.track-click', // Elements with track-click class
        ],
      },
      session_recording: {
        enabled: process.env.NODE_ENV === 'production', // Only enable in production
        sample_rate: 0.1, // Record 10% of sessions
        minimum_duration_milliseconds: 1000, // Only record sessions > 1 second
      },
      loaded: (posthog) => {
        console.log('✅ PostHog Loaded Successfully!');
        console.log('✅ PostHog is ready to track events');
        console.log('⚡ Real-time mode: Events sent immediately (no batching)');
        if (process.env.NODE_ENV === 'development') {
          console.log('🔍 PostHog Debug Mode: Enabled');
          posthog.debug(); // Re-enable debug for troubleshooting
        }
      },
      // DIAGNOSTIC: Catch network errors when sending events
      on_xhr_error: (failedRequest) => {
        console.error('❌ POSTHOG XHR ERROR: Event failed to send!');
        console.error('   Failed request:', failedRequest);
        console.error('   This usually means:');
        console.error('   1. Browser privacy settings are blocking PostHog');
        console.error('   2. Network/firewall is blocking the request');
        console.error('   3. CORS or network configuration issue');
      },
    });
  } else {
    console.error('❌ PostHog NOT initialized - missing key or host!');
  }
}

export function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname && posthog && typeof window !== 'undefined') {
      let url = window.origin + pathname;
      if (searchParams && searchParams.toString()) {
        url = url + '?' + searchParams.toString();
      }

      posthog.capture('$pageview', {
        $current_url: url,
        $pathname: pathname,
      });
    }
  }, [pathname, searchParams]);

  return null;
}

export default function PostHogProvider({ children }) {
  return <PHProvider client={posthog}>{children}</PHProvider>;
}

// Export posthog instance for direct usage
export { posthog };