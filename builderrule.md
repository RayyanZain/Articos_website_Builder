  Code Style & Formatting

  - Indentation preferences (tabs vs spaces, 2 vs 4 spaces)
  - Quote style (single vs double quotes)
  - Line length limits
  - Naming conventions (camelCase, PascalCase, kebab-case)

  Framework/Library Patterns

  - Preferred React patterns (functional components, hooks usage)
  - State management approach (Context, Redux, Zustand)
  - Styling method (CSS modules, Tailwind, styled-components)
  - File organization structure

  Project-Specific Rules

  - "Always use TypeScript strict mode"
  - "Prefer named exports over default exports"
  - "All components must have PropTypes/TypeScript interfaces"
  - "Use async/await instead of .then()"
  - "Follow Airbnb style guide"

  Technology Constraints

  - "Only use React 18+ features"
  - "Avoid using jQuery"
  - "Must support IE11" (or modern browsers only)
  - "Prefer native Web APIs over libraries"

  Testing Requirements

  - "All new features need unit tests"
  - "Use Jest and React Testing Library"
  - "Maintain 80% code coverage"

  Example Custom Instructions:

  - Use TypeScript for all new files
  - Follow functional React patterns with hooks
  - Use Tailwind CSS for styling
  - Prefer named exports
  - Add JSDoc comments for complex functions
  - All API calls should include error handling

  If you're unsure, you can leave it empty initially and add instructions    
   later as patterns emerge!

> Custom Instructions
Optional: Add custom AI instructions
AI Instructions

Provide custom instructions to guide the AI when working on your project.    
 This is optional.

Example: Always use TypeScript strict mode. Follow our component naming      
conventions in /docs/conventions.md. Prefer functional components with       
hooks.
 give me for that only please 

● Here are custom instructions you can use for your Articos Landing Page     
  project:

  - Write clean, modern JavaScript/TypeScript code
  - Use semantic HTML5 elements for better accessibility
  - Follow responsive design principles - mobile-first approach
  - Optimize images and assets for web performance
  - Keep components modular and reusable
  - Add descriptive comments for complex logic
  - Ensure cross-browser compatibility
  - Use meaningful variable and function names
  - Implement proper error handling for async operations
  - Follow consistent file naming conventions
  - Prioritize page load speed and performance
  - Include alt text for all images
  - Use CSS best practices (avoid !important, use CSS variables)
  - Test responsiveness on mobile, tablet, and desktop viewports

  Or a shorter version:

  - Use modern ES6+ JavaScript syntax
  - Mobile-first responsive design
  - Semantic HTML for accessibility
  - Optimize for performance and fast page loads
  - Keep code clean, modular, and well-commented
  - Ensure cross-browser compatibility

  Choose based on your needs - you can always edit or add more specific      
  instructions later!

> more good @articos-website\ after analzue that tell me only 

● I'll analyze your articos-website project to give you tailored custom      
  instructions.

● Explore(Analyze articos-website codebase)
  ⎿  Done (25 tool uses · 73.7k tokens · 1m 49s)

● Based on analyzing your articos-website codebase, here are custom
  instructions tailored specifically to your project:

  - Use Next.js 15 App Router patterns with /app directory structure
  - All UI components must have 'use client' directive at the top
  - Write functional components using 'export default function
  ComponentName()' (not arrow functions)
  - Pure JavaScript only - no TypeScript
  - Use Tailwind CSS v4 utility classes for all styling
  - Follow mobile-first responsive design with breakpoints: xs (360px),      
  sm, md, lg, xl, 2xl
  - Use custom typography classes from globals.css: heading-hero,
  heading-section, text-body-lg, text-body-md, text-body-sm
  - Implement triple analytics tracking for all user interactions:
  posthog.capture(), trackEvent() for Mixpanel, and
  window.dataLayer.push() for GTM
  - Track time on page, scroll depth, and click positions for all CTA        
  buttons
  - Use useState for form inputs and UI state, useRef for mount time
  tracking and DOM elements
  - Validate email with regex pattern, show errors only after field is       
  touched
  - Handle modal overflow with document.body.style.overflow manipulation     
  in useEffect
  - Use Next.js Image component with proper width, height, and alt text      
  - Implement outside-click handlers for dropdowns using refs and event      
  listeners
  - Add proper cleanup functions in useEffect hooks
  - Use semantic HTML and ARIA labels for accessibility
  - Follow existing gradient pattern: orange (#FEA502) to yellow
  (#F7D003)
  - Dark background: #161616 with white text and gray (#9CA3AF) secondary    
   text
  - Add keyboard support (Escape key) for closing modals
  - Optimize images with priority prop for above-the-fold content
  - Include proper SEO metadata in page.js files
  - Handle API errors gracefully with try-catch blocks
  - Use environment variables for sensitive keys (SendGrid, PostHog,
  Google Sheets)

  Copy this into your Custom Instructions field! ✨

> AI Model

Custom Instructions

Help Visual Copilot understand your project

write that as well set the guaradrails and other things that follow same     
on claude code and builder 

● Here's a comprehensive AI Model Custom Instructions document for
  Builder.io Visual Copilot that follows your project's patterns:

  # AI Model Configuration for Articos Website

  ## Core Principles & Guardrails

  ### Code Quality Standards
  - Write clean, production-ready code that follows existing patterns in     
  the codebase
  - Test all functionality before considering a task complete
  - Never introduce security vulnerabilities (XSS, injection attacks,        
  exposed API keys)
  - Prioritize performance and page load speed in all implementations        
  - Ensure cross-browser compatibility (Chrome, Firefox, Safari, Edge)       

  ### What AI Should Do
  - Analyze existing code patterns before making changes
  - Follow the exact file structure and naming conventions already in use    
  - Ask clarifying questions when requirements are ambiguous
  - Provide explanations for complex logic and architectural decisions       
  - Suggest optimizations and best practices when appropriate
  - Track progress on multi-step tasks using structured task lists

  ### What AI Should NOT Do
  - Never modify or delete .env files or expose environment variables        
  - Never change existing analytics tracking without explicit instruction    
  - Never remove accessibility features or ARIA labels
  - Never disable form validation or security measures
  - Never bypass error handling or remove try-catch blocks
  - Never create files in locations that don't match the existing
  structure
  - Never use TypeScript - this is a pure JavaScript project
  - Never use arrow functions for React component definitions
  - Never skip analytics tracking on new user interactions

  ---

  ## Tech Stack Requirements

  ### Framework & Libraries
  - **Next.js 15.5.2** with App Router (/app directory)
  - **React 19.1.1** with functional components and hooks
  - **Tailwind CSS 4.1.13** for all styling
  - **PostHog, Mixpanel, GTM** for analytics (all three required on user     
  actions)
  - **SendGrid** for email, **Google Sheets API** for data storage
  - **Node.js 20** runtime

  ### Build & Development
  - Dev server: `npm run dev` on http://localhost:3000
  - Build command: `npm run build`
  - Use PostCSS with Tailwind plugin
  - Images: Next.js Image component with unoptimized: true flag

  ---

  ## Code Style & Patterns

  ### React Component Structure
  ```javascript
  'use client';

  import { useState, useRef, useEffect } from 'react';
  import { usePostHog } from '@/app/providers/PostHogProvider';
  import { trackEvent } from '@/app/providers/MixpanelProvider';

  export default function ComponentName() {
    // 1. Hook declarations first
    const posthog = usePostHog();
    const mountTimeRef = useRef(Date.now());
    const [state, setState] = useState(initialValue);

    // 2. useEffect hooks
    useEffect(() => {
      mountTimeRef.current = Date.now();
    }, []);

    // 3. Event handlers with triple analytics tracking
    const handleClick = () => {
      const timeOnPage = Math.round((Date.now() - mountTimeRef.current) /    
   1000);

      // PostHog
      posthog?.capture('event_name', {
        location: 'component_name',
        time_on_page: timeOnPage
      });

      // Mixpanel
      trackEvent('Event Name', {
        location: 'component_name',
        time_on_page: timeOnPage
      });

      // Google Tag Manager
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'event_name',
          location: 'component_name',
          time_on_page: timeOnPage,
          timestamp: new Date().toISOString()
        });
      }
    };

    // 4. Return JSX
    return (
      <div className="container-responsive">
        {/* Component content */}
      </div>
    );
  }

  Required Patterns

  Component Definition:
  - Always use export default function ComponentName() {} (NOT arrow
  functions)
  - Add 'use client' directive at top of all UI components
  - Import React hooks from 'react', not as React.useState

  State Management:
  - Use useState for form inputs, UI toggles, modals, dropdowns
  - Use useRef for tracking mount times, DOM element references
  - Use useEffect for side effects with proper cleanup functions
  - Dependency arrays must be complete and correct

  Analytics Tracking (MANDATORY):
  - Every button click must trigger all three analytics platforms
  - Track: time_on_page, scroll_depth, click_position, source_section        
  - Use consistent event naming: snake_case for PostHog/GTM, Title Case      
  for Mixpanel
  - Example events: signup_cta_clicked, video_play_clicked,
  navigation_clicked

  Form Handling:
  const [formData, setFormData] = useState({ email: '', purpose: '' });      
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({ email: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate on blur
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  // Show errors only after field is touched
  const showError = (field) => touched[field] && errors[field];

  // Email validation regex
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  Modal Management:
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showModal]);

  // Escape key handler
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setShowModal(false);
    };
    if (showModal) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);      
  }, [showModal]);

  Dropdown Outside Click:
  const dropdownRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current &&
  !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown',
  handleClickOutside);
  }, [isOpen]);

  ---
  Styling Guidelines

  Tailwind CSS Usage

  - Mobile-first responsive design - start with mobile, then add
  breakpoints
  - Use custom breakpoints: xs: (360px), sm:, md:, lg:, xl:, 2xl:
  - Use custom typography classes from globals.css:
    - Headings: heading-hero, heading-section, heading-subsection,
  heading-card
    - Body: text-body-lg, text-body-md, text-body-sm
    - Hero: text-hero-sub, text-section-sub
    - Stats: text-stat, text-stat-label

  Color Palette

  // Primary gradient (buttons, CTAs)
  background: linear-gradient(135deg, #FEA502 0%, #F7D003 100%)

  // Background colors
  --dark-bg: #161616        // Main background
  --darker-bg: #0A0A0A      // Sections

  // Text colors
  --text-primary: #FFFFFF   // Main text
  --text-secondary: #9CA3AF // Secondary text
  --text-muted: #6B7280     // Muted text

  // Status colors
  --success: #4ADE80        // Green
  --info: #60A5FA           // Blue
  --warning: #C084FC        // Purple
  --error: #EF4444          // Red

  Responsive Containers

  <div className="container-responsive">
    // Automatically handles max-width and responsive padding
  </div>

  Button Styles

  // Primary CTA button
  <button className="relative px-8 py-4 text-lg font-semibold text-white     
  bg-gradient-to-r from-[#FEA502] to-[#F7D003] rounded-lg hover:scale-105    
   transition-transform duration-300">
    Get Started
  </button>

  // Secondary button
  <button className="px-6 py-3 text-base font-medium text-white border       
  border-gray-600 rounded-lg hover:bg-gray-800 transition-colors
  duration-200">
    Learn More
  </button>

  Image Optimization

  import Image from 'next/image';

  <Image
    src="/image.png"
    alt="Descriptive alt text"
    width={actualWidth}
    height={actualHeight}
    className="w-full h-auto"
    priority={isAboveFold}  // Add for hero images
  />

  ---
  File Organization

  Directory Structure

  app/
  ├── layout.js                 # Root layout with metadata & providers      
  ├── page.js                   # Main landing page
  ├── globals.css               # Global styles & animations
  ├── [route]/
  │   └── page.js              # Route-specific pages
  ├── api/
  │   └── [endpoint]/
  │       └── route.js         # API endpoints (POST, GET handlers)
  ├── components/
  │   ├── Header.js            # Reusable UI components
  │   ├── Footer.js
  │   └── [FeatureName]/       # Feature-specific components
  │       ├── Section.js
  │       └── Form.js
  ├── lib/
  │   └── [service].js         # Utility functions & API integrations        
  └── providers/
      ├── PostHogProvider.js   # Analytics providers
      └── MixpanelProvider.js

  Naming Conventions

  - Files: PascalCase for components (WaitlistForm.js), camelCase for        
  utilities (googleSheets.js)
  - Components: PascalCase (export default function WaitlistForm())
  - Variables: camelCase (const isSubmitting = false)
  - Constants: UPPER_SNAKE_CASE (const API_ENDPOINT = '...')
  - CSS Classes: kebab-case for custom classes, Tailwind utilities as-is     

  ---
  API Routes & Backend

  API Route Pattern

  // app/api/waitlist/route.js
  import { NextResponse } from 'next/server';

  export async function POST(request) {
    try {
      // 1. Parse request body
      const { email, purpose } = await request.json();

      // 2. Validate inputs
      if (!email || !purpose) {
        return NextResponse.json(
          { error: 'Missing required fields' },
          { status: 400 }
        );
      }

      // 3. Process data (SendGrid, Google Sheets, etc.)
      await sendEmail(email);
      await addToSheet(email, purpose);

      // 4. Track in PostHog (server-side)
      posthog.capture({
        distinctId: email,
        event: 'waitlist_signup_completed',
        properties: { purpose }
      });

      // 5. Return success response
      return NextResponse.json(
        { message: 'Success', data: { email } },
        { status: 200 }
      );

    } catch (error) {
      console.error('API Error:', error);
      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      );
    }
  }

  Environment Variables

  - Access using process.env.VARIABLE_NAME
  - Never expose in client-side code unless prefixed with NEXT_PUBLIC_       
  - Always validate existence before use
  - Never commit .env file to git

  ---
  Accessibility Requirements

  Semantic HTML

  <header>
    <nav aria-label="Main navigation">
      <ul role="list">
        <li><a href="#features">Features</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section aria-labelledby="hero-heading">
      <h1 id="hero-heading">Build with evidence, not hope</h1>
    </section>
  </main>

  <footer role="contentinfo">
    // Footer content
  </footer>

  Interactive Elements

  - All buttons must have descriptive text or aria-label
  - Form inputs must have associated <label> elements
  - Modal dialogs must trap focus and have role="dialog"
  - Keyboard navigation: Tab, Escape, Enter must work
  - Minimum touch target: 44x44px for mobile

  Images & Media

  - All images must have meaningful alt text
  - Decorative images: alt="" or use CSS background
  - Videos must have captions or transcripts

  ---
  Performance Optimization

  Core Web Vitals Targets

  - LCP (Largest Contentful Paint): < 2.5s
  - FID (First Input Delay): < 100ms
  - CLS (Cumulative Layout Shift): < 0.1

  Best Practices

  // 1. Lazy load components
  const DynamicComponent = dynamic(() => import('./Component'), {
    loading: () => <LoadingSpinner />,
    ssr: false
  });

  // 2. Optimize images
  <Image
    src="/hero.jpg"
    alt="Hero"
    width={1920}
    height={1080}
    priority           // Above fold
    quality={85}       // Balance quality vs size
  />

  // 3. Minimize re-renders
  const MemoizedComponent = React.memo(ExpensiveComponent);

  // 4. Debounce expensive operations
  const debouncedSearch = useDebounce(searchTerm, 300);

  ---
  Testing & Validation Checklist

  Before Committing Code

  - All analytics tracking is implemented (PostHog + Mixpanel + GTM)
  - Form validation shows errors only after field is touched
  - Modals prevent body scroll and handle Escape key
  - Images have proper alt text and are optimized
  - Responsive design works on mobile, tablet, desktop (360px to 2560px)     
  - No console errors or warnings in browser
  - API endpoints have proper error handling
  - Environment variables are not exposed in client code
  - Accessibility: keyboard navigation works, ARIA labels present
  - No TypeScript - all files are .js
  - Components use function declarations, not arrow functions

  Cross-Browser Testing

  - Test in Chrome, Firefox, Safari, Edge
  - Test on iOS and Android devices
  - Verify hover states work on desktop, touch works on mobile

  ---
  Common Tasks & Patterns

  Adding a New Component

  1. Create file in /app/components/ with PascalCase name
  2. Add 'use client' directive at top
  3. Import required hooks and providers
  4. Implement mount time tracking with useRef
  5. Add analytics tracking to all interactive elements
  6. Style with Tailwind CSS utilities and custom classes
  7. Ensure responsive design with breakpoints
  8. Add proper accessibility attributes

  Adding a New Page

  1. Create directory in /app/[route-name]/
  2. Add page.js with metadata export
  3. Import and compose components
  4. Add to Header navigation if needed
  5. Test SEO metadata with Open Graph preview tools

  Adding a New API Endpoint

  1. Create /app/api/[endpoint]/route.js
  2. Export async POST or GET function
  3. Validate inputs thoroughly
  4. Implement error handling with try-catch
  5. Return proper HTTP status codes
  6. Track successful operations in PostHog server-side
  7. Test with Postman or Thunder Client

  Adding Analytics Event

  // Event naming convention
  const eventName = 'feature_action_clicked';  // snake_case
  const mixpanelName = 'Feature Action Clicked'; // Title Case

  // Required properties
  const properties = {
    location: 'component_name',
    time_on_page: timeInSeconds,
    scroll_depth: percentScrolled,
    timestamp: new Date().toISOString(),
    // Any additional context
  };

  // Track in all three platforms
  posthog?.capture(eventName, properties);
  trackEvent(mixpanelName, properties);
  window.dataLayer?.push({ event: eventName, ...properties });

  ---
  Security Guidelines

  Input Validation

  // Email validation
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Sanitize user input before API calls
  const sanitizeInput = (input) => {
    return input.trim().replace(/[<>]/g, '');
  };

  // Never trust client-side validation alone - always validate on server    

  API Security

  - Validate all request bodies in API routes
  - Use environment variables for sensitive keys
  - Implement rate limiting for form submissions
  - Sanitize data before storing in Google Sheets
  - Never expose API keys in client-side code

  XSS Prevention

  - Never use dangerouslySetInnerHTML without sanitization
  - Escape user-generated content
  - Use React's built-in XSS protection (JSX escaping)

  ---
  Error Handling Patterns

  Client-Side

  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/endpoint', {
        method: 'POST',
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Something went wrong');
      }

      const result = await response.json();
      // Handle success

    } catch (err) {
      setError(err.message);
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  Server-Side

  try {
    // Operation that might fail
    await riskyOperation();
  } catch (error) {
    console.error('Error in API route:', error);

    // Log to monitoring service
    if (posthog) {
      posthog.capture({
        distinctId: 'system',
        event: 'api_error',
        properties: {
          endpoint: '/api/endpoint',
          error: error.message
        }
      });
    }

    // Return user-friendly error
    return NextResponse.json(
      { error: 'Unable to process request. Please try again.' },
      { status: 500 }
    );
  }

  ---
  Summary: Key Guardrails

  ✅ DO:
  - Follow existing patterns exactly
  - Add triple analytics tracking on all interactions
  - Validate forms and show errors only after blur/touch
  - Use semantic HTML and ARIA labels
  - Optimize images with Next.js Image component
  - Handle errors gracefully with user-friendly messages
  - Clean up side effects in useEffect hooks
  - Test responsive design on multiple screen sizes
  - Use Tailwind utilities and custom typography classes
  - Write pure JavaScript (no TypeScript)

  ❌ DON'T:
  - Use arrow functions for component definitions
  - Skip analytics tracking on new features
  - Remove or modify existing security measures
  - Expose environment variables in client code
  - Create new file structures that don't match existing patterns
  - Ignore accessibility requirements
  - Use inline styles instead of Tailwind classes (except for dynamic        
  values)
  - Commit sensitive information to git
  - Make breaking changes without discussion
  - Bypass form validation or error handling

  ---
  Contact & Resources

  - Documentation: /README.md
  - Environment Setup: /.env.example
  - Design System: /app/globals.css (typography, animations)
  - Analytics Setup: /app/providers/
  - API Examples: /app/api/waitlist/route.js

  When in doubt, analyze existing components for patterns before
  implementing new features.

  ---

  **Copy this entire block into Builder.io Visual Copilot's Custom 
  Instructions!** This gives the AI:
  - ✅ Clear guardrails and security boundaries
  - ✅ Your exact coding patterns and conventions
  - ✅ Analytics tracking requirements
  - ✅ Style guide and component patterns
  - ✅ File structure and naming conventions
  - ✅ Testing and validation checklists
