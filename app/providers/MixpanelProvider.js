'use client';

import mixpanel from 'mixpanel-browser';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

// Initialize Mixpanel on the client side
if (typeof window !== 'undefined') {
  const mpToken = '53bc9ccf92325cdb6dba622b8a2bbc08';

  console.log('🔧 Mixpanel Init Check:');
  console.log('  - Window available:', typeof window !== 'undefined');
  console.log('  - Token exists:', !!mpToken);

  console.log('✅ Initializing Mixpanel with token');
  mixpanel.init(mpToken, {
      // AUTOCAPTURE - Automatically track user interactions
      autocapture: true,

      // SESSION REPLAY - Record 100% of sessions for analysis
      record_sessions_percent: 100,

      // CROSS-DOMAIN TRACKING CONFIGURATION
      // This ensures seamless tracking between articos.com and platform.articos.com
      cross_subdomain_cookie: true, // Share cookies across subdomains
      cookie_domain: '.articos.com', // Persist user identity across domains
      persistence: 'cookie', // Use localStorage for better persistence

      // Track all pages by default
      track_pageview: false, // We'll manually track pageviews for better control

      // Other useful configurations
      ignore_dnt: false, // Respect Do Not Track
      loaded: function(mixpanel) {
        console.log('✅ Mixpanel Loaded Successfully!');
        console.log('✅ Mixpanel is ready to track events');
        console.log('🌐 Cross-domain tracking: ENABLED');
        console.log('🎥 Session replay: ENABLED (100%)');
        console.log('🤖 Autocapture: ENABLED');
        console.log('📍 Distinct ID:', mixpanel.get_distinct_id());

        if (process.env.NODE_ENV === 'development') {
          console.log('🔍 Mixpanel Debug Mode: Enabled');
        }
      },

      // Debug mode in development
      debug: process.env.NODE_ENV === 'development',

      // API configuration
      api_host: 'https://api.mixpanel.com', // Default Mixpanel API

      // Batch configuration for performance
      batch_requests: true,
      batch_size: 50,
      batch_flush_interval_ms: 5000,
    });

    // Set super properties that will be sent with every event
    mixpanel.register({
      'Domain': 'articos.com',
      'Environment': process.env.NODE_ENV,
      'Platform': 'Web',
    });

    console.log('✅ Mixpanel super properties registered');
}

// Component to track page views
export function MixpanelPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname && typeof window !== 'undefined' && mixpanel.__loaded) {
      let url = window.origin + pathname;
      if (searchParams && searchParams.toString()) {
        url = url + '?' + searchParams.toString();
      }

      // Track page view
      mixpanel.track('Page View', {
        'Page URL': url,
        'Page Path': pathname,
        'Referrer': document.referrer,
        'Search Params': searchParams?.toString() || '',
      });

      console.log('📊 Mixpanel Page View tracked:', pathname);
    }
  }, [pathname, searchParams]);

  return null;
}

// Component to handle cross-domain navigation
export function MixpanelCrossDomainLinks() {
  useEffect(() => {
    if (typeof window !== 'undefined' && mixpanel.__loaded) {
      // Get all links pointing to platform.articos.com
      const platformLinks = document.querySelectorAll('a[href*="platform.articos.com"]');

      platformLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          const distinctId = mixpanel.get_distinct_id();
          const href = this.getAttribute('href');

          if (href && distinctId) {
            // Add distinct_id as URL parameter for cross-domain tracking
            const url = new URL(href);
            url.searchParams.set('mp_distinct_id', distinctId);

            // Update the link href
            this.setAttribute('href', url.toString());

            console.log('🔗 Cross-domain link prepared:', url.toString());
          }
        });
      });

      console.log('✅ Cross-domain links configured:', platformLinks.length, 'links found');
    }
  }, []);

  return null;
}

// Main provider component
export default function MixpanelProvider({ children }) {
  useEffect(() => {
    // Check for distinct_id in URL parameters (coming from another domain)
    if (typeof window !== 'undefined' && mixpanel.__loaded) {
      const urlParams = new URLSearchParams(window.location.search);
      const distinctId = urlParams.get('mp_distinct_id');

      if (distinctId) {
        console.log('🔗 Found distinct_id from cross-domain navigation:', distinctId);
        mixpanel.identify(distinctId);

        // Clean up the URL (remove the parameter)
        urlParams.delete('mp_distinct_id');
        const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
        window.history.replaceState({}, '', newUrl);
      }
    }
  }, []);

  return <>{children}</>;
}

// Helper functions for tracking events
export const trackEvent = (eventName, properties = {}) => {
  if (typeof window !== 'undefined' && mixpanel.__loaded) {
    mixpanel.track(eventName, properties);
    console.log('📊 Event tracked:', eventName, properties);
  }
};

export const identifyUser = (userId, properties = {}) => {
  if (typeof window !== 'undefined' && mixpanel.__loaded) {
    mixpanel.identify(userId);
    if (Object.keys(properties).length > 0) {
      mixpanel.people.set(properties);
    }
    console.log('👤 User identified:', userId);
  }
};

export const resetUser = () => {
  if (typeof window !== 'undefined' && mixpanel.__loaded) {
    mixpanel.reset();
    console.log('🔄 User reset');
  }
};

// Export mixpanel instance for direct usage
export { mixpanel };
