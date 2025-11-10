'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { usePostHog } from 'posthog-js/react';
import { trackEvent, identifyUser } from '../providers/MixpanelProvider';

export default function WaitlistForm({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [purpose, setPurpose] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [touched, setTouched] = useState({ email: false, purpose: false });
  const dropdownRef = useRef(null);
  const posthog = usePostHog();

  const purposeOptions = [
    { value: 'user-interviews', label: 'User Interviews' },
    { value: 'experience-testing', label: 'Experience Testing' },
    { value: 'messaging-experimentation', label: 'Messaging Experimentation' }
  ];

  // Track form open/close
  useEffect(() => {
    if (isOpen) {
      posthog?.capture('waitlist_form_opened');
      trackEvent('Waitlist Form Opened');

      // GA4 tracking via GTM dataLayer
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'waitlist_form_opened',
          timestamp: new Date().toISOString()
        });
      }
    }
  }, [isOpen, posthog]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handleSelectPurpose = (value, label) => {
    setPurpose(value);
    setIsDropdownOpen(false);
    setTouched(prev => ({ ...prev, purpose: true }));
    setErrors(prev => ({ ...prev, purpose: '' }));
    if (isSuccess) setIsSuccess(false);

    // Track purpose selection
    posthog?.capture('waitlist_purpose_selected', {
      purpose: value,
      purpose_label: label
    });
    trackEvent('Waitlist Purpose Selected', {
      purpose: value,
      purpose_label: label
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'waitlist_purpose_selected',
        purpose: value,
        purpose_label: label,
        timestamp: new Date().toISOString()
      });
    }
  };

  const getSelectedLabel = () => {
    const selected = purposeOptions.find(opt => opt.value === purpose);
    return selected ? selected.label : 'Select Purpose';
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return 'Please enter your email address';
    }
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address (e.g., name@example.com)';
    }
    return '';
  };

  const validateForm = () => {
    const newErrors = {};

    const emailError = validateEmail(email);
    if (emailError) newErrors.email = emailError;

    if (!purpose) {
      newErrors.purpose = 'Please select a purpose from the dropdown';
    }

    setErrors(newErrors);

    // Track validation errors
    if (Object.keys(newErrors).length > 0) {
      posthog?.capture('waitlist_form_validation_error', {
        errors: Object.keys(newErrors),
        error_details: newErrors
      });
      trackEvent('Waitlist Form Validation Error', {
        errors: Object.keys(newErrors),
        error_details: newErrors
      });

      // GA4 tracking via GTM dataLayer
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'waitlist_form_error',
          error_type: 'validation',
          error_fields: Object.keys(newErrors),
          timestamp: new Date().toISOString()
        });
      }
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (touched.email) {
      setErrors(prev => ({ ...prev, email: validateEmail(e.target.value) }));
    }
    if (isSuccess) setIsSuccess(false);
  };

  const handleEmailBlur = () => {
    setTouched(prev => ({ ...prev, email: true }));
    setErrors(prev => ({ ...prev, email: validateEmail(email) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({ email: true, purpose: true });

    if (!validateForm()) {
      return;
    }

    // Track form submission attempt
    posthog?.capture('waitlist_form_submitted', {
      purpose: purpose,
      has_email: !!email
    });
    trackEvent('Waitlist Form Submitted', {
      purpose: purpose,
      has_email: !!email
    });

    // GA4 tracking via GTM dataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'waitlist_form_submitted',
        purpose: purpose,
        has_email: !!email,
        timestamp: new Date().toISOString()
      });
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // Make API call to send emails
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, purpose }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit form');
      }

      console.log('Form submitted successfully:', { email, purpose });

      // Track successful submission
      posthog?.capture('waitlist_form_success', {
        purpose: purpose
      });
      trackEvent('Waitlist Signup Success', {
        purpose: purpose
      });

      // Send event to Google Tag Manager
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'waitlist_signup',
          purpose: purpose,
          timestamp: new Date().toISOString()
        });
      }

      // Identify the user for future tracking
      posthog?.identify(email, {
        email: email,
        purpose: purpose,
        signup_date: new Date().toISOString()
      });
      identifyUser(email, {
        $email: email,
        purpose: purpose,
        signup_date: new Date().toISOString()
      });

      setIsSuccess(true);
      setEmail('');
      setPurpose('');
      setTouched({ email: false, purpose: false });

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        posthog?.capture('waitlist_form_closed', {
          reason: 'success_auto_close'
        });
        trackEvent('Waitlist Form Closed', {
          reason: 'success_auto_close'
        });

        // GA4 tracking via GTM dataLayer
        if (typeof window !== 'undefined') {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'waitlist_form_closed',
            exit_reason: 'success_auto_close',
            timestamp: new Date().toISOString()
          });
        }
      }, 3000);
    } catch (error) {
      console.error('Error submitting form:', error);

      // Track submission error
      posthog?.capture('waitlist_form_error', {
        error_message: error.message,
        purpose: purpose
      });
      trackEvent('Waitlist Form Error', {
        error_message: error.message,
        error_type: 'submission',
        purpose: purpose
      });

      // GA4 tracking via GTM dataLayer
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'waitlist_form_error',
          error_type: 'submission',
          error_message: error.message,
          purpose: purpose,
          timestamp: new Date().toISOString()
        });
      }

      setErrors({ submit: error.message || 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => {
          onClose();
          posthog?.capture('waitlist_form_closed', {
            reason: 'backdrop_click',
            had_email: !!email,
            had_purpose: !!purpose
          });
          trackEvent('Waitlist Form Closed', {
            reason: 'backdrop_click',
            had_email: !!email,
            had_purpose: !!purpose
          });

          // GA4 tracking via GTM dataLayer
          if (typeof window !== 'undefined') {
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'waitlist_form_closed',
              exit_reason: 'backdrop_click',
              had_email: !!email,
              had_purpose: !!purpose,
              timestamp: new Date().toISOString()
            });
          }
        }}
      />

      <div className="relative w-full max-w-[734px] bg-[#161616] rounded-[20px] overflow-hidden my-8">
        {/* Yellow blur effect at top */}
        <div className="absolute bg-[rgba(247,208,3,0.3)] blur-[150px] filter h-[399px] w-[405px] left-[599px] top-[-254px]" />

        {/* Close button */}
        <button
          type="button"
          onClick={() => {
            onClose();
            posthog?.capture('waitlist_form_closed', {
              reason: 'close_button',
              had_email: !!email,
              had_purpose: !!purpose
            });
            trackEvent('Waitlist Form Closed', {
              reason: 'close_button',
              had_email: !!email,
              had_purpose: !!purpose
            });

            // GA4 tracking via GTM dataLayer
            if (typeof window !== 'undefined') {
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({
                event: 'waitlist_form_closed',
                exit_reason: 'close_button',
                had_email: !!email,
                had_purpose: !!purpose,
                timestamp: new Date().toISOString()
              });
            }
          }}
          className="absolute top-[25px] right-[25px] z-50 text-white/60 hover:text-white transition-colors cursor-pointer p-2"
          aria-label="Close form"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" fill="white" fillOpacity="0.2" />
            <path d="M15 9L9 15M9 9L15 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 min-h-[600px]">
          <div className="w-full max-w-[516px] mb-10">
            <h2 className="text-[32px] sm:text-[45px] lg:text-[60px] leading-[36px] sm:leading-[50px] lg:leading-[65px] tracking-[-0.0375rem] mb-0 font-manrope">
              <span className="text-white font-extrabold">Free</span>{' '}
              <span className="text-[#9CA3AF] font-semibold">to join.</span>
            </h2>
            <h2 className="text-[32px] sm:text-[45px] lg:text-[60px] leading-[36px] sm:leading-[50px] lg:leading-[65px] tracking-[-0.0375rem] font-manrope">
              <span className="text-[#9CA3AF] font-semibold">No</span>{' '}
              <span className="text-white font-extrabold">commitment.</span>
            </h2>
          </div>

          <p className="text-base sm:text-lg lg:text-[1.25rem] leading-[1.5rem] sm:leading-[1.75rem] lg:leading-[1.875rem] text-white/80 font-normal font-manrope mb-6 sm:mb-8 lg:mb-10 max-w-[517px]">
            Beta access opens this quarter, secure your spot today!
          </p>

          <form onSubmit={handleSubmit} className="w-full max-w-[499px] space-y-6 sm:space-y-8 lg:space-y-10" noValidate>
            <div className="space-y-6 sm:space-y-8 lg:space-y-10">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={handleEmailChange}
                onBlur={handleEmailBlur}
                className={`w-full h-[60px] sm:h-[65px] lg:h-[70px] px-6 sm:px-8 lg:px-[34px] bg-black border ${errors.email && touched.email ? 'border-red-500' : 'border-[#4B5563]'} rounded-[40px] text-white text-base sm:text-lg lg:text-[20px] font-manrope font-normal placeholder:text-[#D3D3D3] focus:outline-none focus:border-white/40 transition-colors shadow-[0px_4px_15.5px_0px_rgba(0,0,0,0.05)]`}
              />

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsDropdownOpen(!isDropdownOpen);
                    setTouched(prev => ({ ...prev, purpose: true }));
                    if (isSuccess) setIsSuccess(false);
                  }}
                  className={`w-full h-[60px] sm:h-[65px] lg:h-[70px] px-6 sm:px-7 lg:px-[27px] pr-12 sm:pr-14 lg:pr-[60px] bg-black border ${errors.purpose && touched.purpose ? 'border-red-500' : 'border-[#4B5563]'} rounded-[40px] text-base sm:text-lg lg:text-[20px] font-manrope font-normal focus:outline-none focus:border-white/40 cursor-pointer shadow-[0px_4px_15.5px_0px_rgba(0,0,0,0.05)] flex items-center relative`}
                  style={{
                    color: purpose ? 'white' : '#D3D3D3'
                  }}
                >
                  {getSelectedLabel()}
                </button>
                <div className="absolute right-[24px] top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150"
                  style={{
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0)'
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-[#D3D3D3]"
                  >
                    <path
                      d="M6 9L12 15L18 9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {isDropdownOpen && (
                  <div className="absolute top-[68px] left-0 right-0 bg-black border border-[#4B5563] border-t-0 rounded-[40px] shadow-[0px_10px_25px_0px_rgba(0,0,0,0.15)] z-50 overflow-hidden">
                  <div className="py-2">
                    {purposeOptions.map((option, index) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelectPurpose(option.value, option.label)}
                        className="relative w-full px-[27px] py-[16px] text-left text-[#9CA3AF] hover:text-white font-manrope text-[1.25rem] font-normal leading-[1.875rem] cursor-pointer group"
                        style={{
                          borderBottom: index < purposeOptions.length - 1 ? '1px solid rgba(75, 85, 99, 0.2)' : 'none'
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100" />
                        <span className="relative z-10">{option.label}</span>
                      </button>
                    ))}
                  </div>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="relative w-full h-[56px] sm:h-[60px] lg:h-[64px] bg-gradient-to-r from-[#FEA502] to-[#F7D003] text-black font-bold rounded-[9999px] hover:opacity-90 transition-opacity text-lg sm:text-xl lg:text-[22px] flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#FEA502] cursor-pointer"
              style={{
                boxShadow: 'inset 0px 1px 8.4px 0px rgba(0,0,0,0.2), 0px 10px 15px 0px rgba(0,0,0,0.1)',
                fontFamily: "'SF Pro Rounded', -apple-system, BlinkMacSystemFont, sans-serif"
              }}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-[35px] mt-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#4ADE80] opacity-[0.97] rounded-full" />
              <span className="text-white text-xs sm:text-sm lg:text-[0.875rem] font-normal leading-normal text-center" style={{ fontFamily: "'SF Pro Rounded', -apple-system, BlinkMacSystemFont, sans-serif" }}>Limited to 500 teams</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#60A5FA] opacity-[0.957] rounded-full" />
              <span className="text-white text-xs sm:text-sm lg:text-[0.875rem] font-normal leading-normal text-center" style={{ fontFamily: "'SF Pro Rounded', -apple-system, BlinkMacSystemFont, sans-serif" }}>Private beta</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#C084FC] opacity-[0.933] rounded-full" />
              <span className="text-white text-xs sm:text-sm lg:text-[0.875rem] font-normal leading-normal text-center" style={{ fontFamily: "'SF Pro Rounded', -apple-system, BlinkMacSystemFont, sans-serif" }}>No credit card required</span>
            </div>
          </div>

          {/* Validation Messages and Success Message */}
          <div className="mt-6 min-h-[60px] flex items-center justify-center">
            {(errors.email || errors.purpose || errors.submit) && !isSuccess && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-2xl backdrop-blur-sm max-w-[90vw] sm:max-w-none">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="9" stroke="#EF4444" strokeWidth="1.5"/>
                      <path d="M10 6V11" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/>
                      <circle cx="10" cy="14" r="0.5" fill="#EF4444"/>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1 text-center sm:text-left">
                    {errors.email && touched.email && (
                      <p className="text-red-400 text-xs sm:text-sm font-manrope">{errors.email}</p>
                    )}
                    {errors.purpose && touched.purpose && (
                      <p className="text-red-400 text-xs sm:text-sm font-manrope">{errors.purpose}</p>
                    )}
                    {errors.submit && (
                      <p className="text-red-400 text-xs sm:text-sm font-manrope">{errors.submit}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {isSuccess && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl backdrop-blur-sm max-w-[90vw] sm:max-w-none">
                  <div className="flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="9" stroke="#10B981" strokeWidth="1.5"/>
                      <path d="M6 10L9 13L14 7" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-green-400 text-sm sm:text-base font-semibold font-manrope">Welcome aboard! 🎉</p>
                    <p className="text-green-300/80 text-xs sm:text-sm font-manrope mt-1">Thank you for joining our waitlist. We'll be in touch soon!</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}