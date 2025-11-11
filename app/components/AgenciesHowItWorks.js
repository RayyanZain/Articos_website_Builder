'use client';

import { useEffect, useState, useRef } from 'react';

export default function AgenciesHowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [progressHeight, setProgressHeight] = useState(141);
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const stepElements = stepsRef.current;
      const windowHeight = window.innerHeight;
      const triggerPoint = windowHeight * 0.6;

      let currentStep = 0;
      let currentHeight = 141;

      stepElements.forEach((element, index) => {
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top;

          if (elementTop < triggerPoint) {
            currentStep = index;
            const relativePosition = element.offsetTop + 134;
            currentHeight = relativePosition;
          }
        }
      });

      setActiveStep(currentStep);
      setProgressHeight(currentHeight);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      number: "1",
      title: "Tell us what you need",
      description: "Brief us on your target audience, research goals, and what you want to learn. Takes 2 minutes.",
      icon: <img src="/Step1.gif" alt="Tell us what you need" className="w-full h-full object-contain max-w-full max-h-full" />
    },
    {
      number: "2",
      title: "We run the research",
      description: "Our virtual users conduct interviews, validate problems, or review your designs instantly - no scheduling, no delays.",
      icon: <img src="/Step2.gif" alt="We run the research" className="w-full h-full object-contain max-w-full max-h-full" />
    },
    {
      number: "3",
      title: "You get proof",
      description: "Receive structured insights, killer quotes, and prioritized findings ready to strengthen your pitch.",
      icon: <img src="/Step5.gif" alt="You get proof" className="w-full h-full object-contain max-w-full max-h-full" />
    }
  ];

  return (
    <section id="how-it-works" className="bg-[#161616] py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24 max-w-[900px] mx-auto px-4 sm:px-6 lg:px-0">
          <h2 className="heading-section text-white text-center mb-4 sm:mb-5 md:mb-6 lg:mb-7">
            <span className="text-secondary">The "what" and "how"</span>{' '}
            <span className="text-white">should come before</span>{' '}
            <span className="bg-gradient-to-r from-[#FEA502] to-[#F7D003] bg-clip-text text-transparent">the "when to use"</span>
          </h2>
          <p className="text-section-sub text-muted text-center max-w-[750px] mx-auto">
            From pitch prep to proof in 30 minutes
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
                  index < 2 ? 'mb-12 sm:mb-20 md:mb-32 lg:mb-[7.8rem]' : ''
                }`}>
                  {/* Left content */}
                  <div className="relative">
                    <div className="relative max-w-[560px]">
                      {/* Large background number */}
                      <div className="absolute top-[10px] sm:top-[15px] md:top-[18px] left-[30px] sm:left-[50px] md:left-[70px] lg:left-[81px] text-[60px] sm:text-[100px] md:text-[140px] lg:text-[192.857px] font-extrabold text-white/[0.04] sm:text-white/[0.05] md:text-white/[0.06] select-none font-manrope leading-[50px] sm:leading-[70px] md:leading-[80px] lg:leading-[108px] -translate-x-1/2">
                        {step.number}
                      </div>

                      {/* Content */}
                      <div className="relative z-10 pl-3 sm:pl-5 md:pl-6 lg:pl-8 pt-[40px] sm:pt-[60px] md:pt-[80px] lg:pt-[101px]">
                        <h3 className={`text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-[800] mb-4 sm:mb-5 md:mb-6 lg:mb-[32px] leading-[2rem] sm:leading-[2.5rem] md:leading-[3rem] lg:leading-[3.5rem] tracking-[-0.015rem] sm:tracking-[-0.02rem] md:tracking-[-0.025rem] lg:tracking-[-0.03rem] font-manrope max-w-[517px] transition-all duration-300 ${
                          index <= activeStep ? 'text-white opacity-100' : 'text-white/60 opacity-80'
                        }`}>
                          {step.title}
                        </h3>

                        <p className={`text-[0.875rem] sm:text-[1rem] md:text-[1.0625rem] lg:text-[1.125rem] mb-8 sm:mb-10 md:mb-12 lg:mb-[52px] leading-[1.4rem] sm:leading-[1.6rem] md:leading-[1.75rem] lg:leading-[1.875rem] font-normal font-manrope max-w-[517px] transition-all duration-300 ${
                          index <= activeStep ? 'text-white/80 opacity-100' : 'text-white/60 opacity-80'
                        }`}>
                          {step.description}
                        </p>

                        {/* Dot */}
                        <div className="hidden lg:flex items-center gap-3 sm:gap-4">
                          <div className={`flex items-center justify-center transition-all duration-300 ${
                            index <= activeStep
                              ? 'w-[16px] sm:w-[18px] lg:w-[20px] h-[16px] sm:h-[18px] lg:h-[20px] bg-gradient-to-r from-[#FEA502] to-[#F7D003] rounded-full shadow-[0_0_20px_rgba(254,165,2,0.5)]'
                              : 'w-[12px] sm:w-[14px] lg:w-[16px] h-[12px] sm:h-[14px] lg:h-[16px] bg-gray-600 rounded-full'
                          }`} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right content - Icon/GIF */}
                  <div className={`relative flex items-center justify-center lg:justify-end transition-all duration-300 ${
                    index <= activeStep ? 'opacity-100' : 'opacity-60'
                  }`}>
                    <div className="w-full max-w-[400px] sm:max-w-[450px] md:max-w-[500px] lg:max-w-[557px] h-[250px] sm:h-[300px] md:h-[350px] lg:h-[426px] bg-[#1f262b] rounded-2xl sm:rounded-3xl flex items-center justify-center p-6 sm:p-8 md:p-10 border border-white/5 overflow-hidden">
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
