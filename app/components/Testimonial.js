'use client';

import { useEffect, useRef } from 'react';

export default function Testimonial() {
  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);

  // ENDLESS SCROLL - Commented out, uncomment to restore
  // useEffect(() => {
  //   const scrollElements = [scrollRef1.current, scrollRef2.current];

  //   scrollElements.forEach((element, index) => {
  //     if (element) {
  //       // Clone the content for infinite scroll
  //       const scrollContent = element.querySelector('.scroll-content');
  //       if (scrollContent) {
  //         const clone = scrollContent.cloneNode(true);
  //         element.appendChild(clone);
  //       }

  //       // Set animation with different speeds and directions
  //       const duration = index === 0 ? '40s' : '35s';
  //       const direction = index === 0 ? 'normal' : 'reverse';

  //       element.style.animation = `scroll-horizontal ${duration} linear infinite ${direction}`;
  //     }
  //   });
  // }, []);

  // First row items (larger values)
  const scrollItemsRow1 = [
    {
      label: "Average recruitment time",
      value: "2-3 weeks",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Cost per study",
      value: "$5,000+",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Wrong participant rate",
      value: "40%",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Insights arrive after decisions",
      value: "Too late",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Feature development moving ahead.",
      value: "Sprint Planning",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Still recruiting participants...",
      value: "User Research",
      valueSize: "text-[1.5rem]"
    }
  ];

  // Second row items (smaller values)
  const scrollItemsRow2 = [
    {
      label: "Feature development moving ahead",
      value: "Sprint Planning",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Average recruitment time",
      value: "2-3 weeks",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Insights arrive after decisions",
      value: "Too late",
      valueSize: "text-[1.5rem]"
    },
    {
      label: "Feature development moving ahead.",
      value: "Sprint Planning",
      valueSize: "text-[1.5rem]"
    }
  ];

  return (
    <section className="bg-[#161616] pt-8 lg:pt-12 pb-6 lg:pb-8">
      <div className="max-w-[1150px] mx-auto px-6 lg:px-0">
        {/* Testimonial Section */}
        <div className="flex flex-col items-center gap-4 mb-0">
          {/* Quote Icon and Logo */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-[40px] h-[40px] flex items-center justify-center">
              <img src="/tabler_quote-filled.svg" alt="" className="w-full h-full opacity-40" />
            </div>
            <div className="opacity-50">
              <img src="/vettio.png" alt="Vettio" className="!h-[26px] w-auto" />
            </div>
          </div>

          {/* Testimonial Content */}
          <div className="max-w-[1048px] text-center px-4 sm:px-6 lg:px-0">
            <p className="text-[1.25rem] sm:text-[1.75rem] md:text-[2rem] lg:text-[2.5rem] leading-[1.75rem] sm:leading-[2.5rem] md:leading-[3rem] lg:leading-[3.5rem] text-white font-normal font-['Manrope'] tracking-[-0.0125rem] sm:tracking-[-0.0175rem] md:tracking-[-0.02rem] lg:tracking-[-0.025rem] text-center mb-6 sm:mb-8">
              &ldquo;The quality of insights was outstanding - on par with real user studies. We saved weeks of work and thousands of dollars by getting clear findings in just minutes.&rdquo;
            </p>
            <div className="text-center font-['Manrope']">
              <span className="text-white text-[1rem] sm:text-[1.25rem] md:text-[1.375rem] lg:text-[1.5rem] font-bold leading-normal block sm:inline">Mohsin Ali Khan</span>
              <span className="text-gray-400 text-[1rem] sm:text-[1.25rem] md:text-[1.375rem] lg:text-[1.5rem] font-bold leading-normal block sm:inline"> - Founder & CEO Vettio</span>
            </div>
          </div>
        </div>
      </div>

      {/* ENDLESS SCROLL SECTION - Commented out, uncomment to restore */}
      {/* <div className="w-full overflow-hidden">
        <div className="flex flex-col justify-center items-start gap-[1.75rem] h-[16.125rem] pb-[0.125rem]">
          <div className="overflow-hidden w-full">
            <div ref={scrollRef1} className="flex gap-[30px] whitespace-nowrap">
              <div className="scroll-content flex gap-[30px]">
                {scrollItemsRow1.map((item, index) => (
                  <div
                    key={`row1-${index}`}
                    className="bg-[#0e0e0e] rounded-[4px] px-4 sm:px-5 md:px-[26px] py-4 sm:py-5 md:py-[27px] flex-shrink-0"
                  >
                    <div className="flex flex-col">
                      <span className="text-[0.875rem] sm:text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] text-white font-normal font-poppins leading-normal">
                        {item.label}
                      </span>
                      <span className="text-[1rem] sm:text-[1.25rem] md:text-[1.375rem] lg:text-[1.5rem] text-gray-400 font-bold font-manrope leading-normal">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-hidden w-full">
            <div ref={scrollRef2} className="flex gap-[30px] whitespace-nowrap">
              <div className="scroll-content flex gap-[30px]">
                {scrollItemsRow2.map((item, index) => (
                  <div
                    key={`row2-${index}`}
                    className="bg-[#0e0e0e] rounded-[4px] px-4 sm:px-5 md:px-[26px] py-4 sm:py-5 md:py-[27px] flex-shrink-0"
                  >
                    <div className="flex flex-col">
                      <span className="text-[0.875rem] sm:text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] text-white font-normal font-poppins leading-normal">
                        {item.label}
                      </span>
                      <span className="text-[1rem] sm:text-[1.25rem] md:text-[1.375rem] lg:text-[1.5rem] text-gray-400 font-bold font-manrope leading-normal">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-horizontal {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style> */}
    </section>
  );
}