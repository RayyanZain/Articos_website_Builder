'use client';

import { useEffect, useState, useRef } from 'react';

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [progressHeight, setProgressHeight] = useState(141);
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const stepElements = stepsRef.current;
      const windowHeight = window.innerHeight;
      const triggerPoint = windowHeight * 0.4; // Slightly above middle for better UX

      let currentStep = 0;
      let currentHeight = 141; // Base height

      // Find the furthest step that has been scrolled past
      stepElements.forEach((element, index) => {
        if (element) {
          const rect = element.getBoundingClientRect();
          const dotPosition = rect.top + 134; // Dot is 134px from top of step container

          // Check if the dot position has passed the trigger point
          if (dotPosition < triggerPoint) {
            currentStep = index;

            // Calculate the actual position of this step's dot relative to the section
            const sectionRect = sectionRef.current.getBoundingClientRect();
            const relativePosition = element.offsetTop + 134;
            currentHeight = relativePosition;
          }
        }
      });

      setActiveStep(currentStep);
      setProgressHeight(currentHeight);
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      number: "1",
      title: "Set Your Research Objective",
      description: "Define what you want to learn - uncover problems, validate solutions, test usability, or refine messaging.",
      icon: (
        <img src="/Step1.gif" alt="Research Objective" className="w-full h-full object-contain" />
      )
    },
    {
      number: "2",
      title: "Choose Your Audience",
      description: "Select the personas or target users that best represent your customer.",
      icon: (
        <img src="/Step2.gif" alt="Choose Audience" className="w-full h-full object-contain" />
      )
    },
    {
      number: "3",
      title: "Design Your Research",
      description: "Define the questions, tasks, or variations you want to test - whether it's an interview, a usability flow, or an experiment.",
      icon: (
        <img src="/Step3.gif" alt="Design Research" className="w-full h-full object-contain" />
      )
    },
    {
      number: "4",
      title: "Launch the Research",
      description: "Run the study instantly with always - available synthetic users and start collecting results in minutes.",
      icon: (
        <img src="/Step4.gif" alt="Launch Research" className="w-full h-full object-contain" />
      )
    },
    {
      number: "5",
      title: "Review Insights",
      description: "Get clear, structured findings that help you make faster, more confident product decisions.",
      icon: (
        <img src="/Step5.gif" alt="Review Insights" className="w-full h-full object-contain" />
      )
    }
  ];

  return (
    <section id="how-it-works" className="bg-[#161616] py-12 sm:py-16 md:py-20 lg:py-32">
      <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-[120px] max-w-[833px] mx-auto px-4 sm:px-6 lg:px-0">
          <h2 className="heading-section text-white text-center mb-4 sm:mb-5 md:mb-6 lg:mb-7">
            <span className="text-secondary">From research</span>{' '}
            <span className="text-white">goal</span>{' '}
            <span className="text-secondary">to</span>{' '}
            <span className="text-white">insights</span>{' '}
            <span className="text-secondary">in</span>{' '}
            <span className="text-white">30 minutes</span>
            <span className="text-[#444444]">.</span>
          </h2>
          <p className="text-body-md text-white text-center">
            Recruiting participants takes weeks, costs thousands, often yields the wrong users,
            and insights arrive too late - forcing teams to rely on gut instinct.
          </p>
        </div>

        {/* Steps with timeline */}
        <div className="relative" ref={sectionRef}>
          {/* Central vertical line - gradient */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-[rgba(254,165,2,0.3)] via-[rgba(247,208,3,0.3)] to-transparent hidden lg:block rounded-full shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1)]" style={{ height: 'calc(100% - 2rem)' }} />

          {/* Animated yellow progress line */}
          <div
            className="absolute left-1/2 transform -translate-x-1/2 w-[3px] bg-yellow-400 rounded-full hidden lg:block top-0 transition-all duration-300 ease-out"
            style={{ height: `${progressHeight}px` }}
          />

          <div className="relative">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative"
                ref={el => stepsRef.current[index] = el}
              >
                {/* Step container */}
                <div className={`flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-0 ${
                  index < 4 ? 'mb-12 sm:mb-20 md:mb-32 lg:mb-[7.8rem]' : ''
                }`}>
                  {/* Left content */}
                  <div className="relative">
                    <div className="relative max-w-[560px]">
                      {/* Large background number - positioned above content */}
                      <div className="absolute top-[10px] sm:top-[15px] md:top-[18px] left-[30px] sm:left-[50px] md:left-[70px] lg:left-[81px] text-[60px] sm:text-[100px] md:text-[140px] lg:text-[192.857px] font-extrabold text-white/[0.04] sm:text-white/[0.05] md:text-white/[0.06] select-none font-manrope leading-[50px] sm:leading-[70px] md:leading-[80px] lg:leading-[108px] -translate-x-1/2">
                        {step.number}
                      </div>

                      {/* Content - positioned to start after the number */}
                      <div className="relative z-10 pl-3 sm:pl-5 md:pl-6 lg:pl-8 pt-[40px] sm:pt-[60px] md:pt-[80px] lg:pt-[101px]">
                        <h3 className={`text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-[800] mb-4 sm:mb-5 md:mb-6 lg:mb-[32px] leading-[2rem] sm:leading-[2.5rem] md:leading-[3rem] lg:leading-[3.5rem] tracking-[-0.015rem] sm:tracking-[-0.02rem] md:tracking-[-0.025rem] lg:tracking-[-0.03rem] font-manrope max-w-[517px] transition-all duration-300 ${
                          index <= activeStep ? 'text-white opacity-100' : 'text-white/60 opacity-80'
                        }`}>
                          {step.title}
                        </h3>
                        <p className={`text-[0.875rem] sm:text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] leading-[1.375rem] sm:leading-[1.5rem] md:leading-[1.6875rem] lg:leading-[1.875rem] font-inter font-normal max-w-[496px] transition-all duration-300 ${
                          index <= activeStep ? 'text-white/80' : 'text-white/40'
                        }`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-[134px]">
                    <div className={`rounded-full transition-all duration-200 ${
                      index <= activeStep
                        ? 'w-[13px] h-[13px] bg-[#f7d003] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_10px_15px_0px_rgba(0,0,0,0.1)]'
                        : 'w-[10px] h-[10px] bg-[rgba(247,208,3,0.3)]'
                    }`} />
                    {index === activeStep && (
                      <div className="absolute inset-0 -m-1">
                        <div className="w-[21px] h-[21px] bg-[#f7d003] rounded-full opacity-30 animate-ping" />
                      </div>
                    )}
                  </div>

                  {/* Right illustration */}
                  <div className="flex items-center justify-center lg:pl-[80px]">
                    <div className={`flex items-center justify-center ${
                      index === 0 ? 'w-[80px] sm:w-[100px] md:w-[120px] lg:w-[127px] h-[80px] sm:h-[100px] md:h-[120px] lg:h-[127px]' :
                      index === 1 ? 'w-[85px] sm:w-[105px] md:w-[125px] lg:w-[134px] h-[85px] sm:h-[105px] md:h-[125px] lg:h-[134px]' :
                      index === 2 ? 'w-[130px] sm:w-[160px] md:w-[190px] lg:w-[206px] h-[83px] sm:h-[102px] md:h-[121px] lg:h-[131px]' :
                      index === 3 ? 'w-[140px] sm:w-[170px] md:w-[200px] lg:w-[220px] h-[93px] sm:h-[113px] md:h-[133px] lg:h-[146px]' :
                      'w-[140px] sm:w-[170px] md:w-[200px] lg:w-[220px] h-[93px] sm:h-[113px] md:h-[133px] lg:h-[146px]'
                    }`}>
                      {step.icon}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}