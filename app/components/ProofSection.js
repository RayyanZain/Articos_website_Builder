export default function ProofSection() {
  return (
    <section id="proof" className="bg-[#161616] py-12 lg:py-20">
      <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* Section header */}
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.75rem] mb-3 sm:mb-4 md:mb-5 lg:mb-6 leading-[2.5rem] sm:leading-[3rem] md:leading-[3.5rem] lg:leading-[4.0625rem] tracking-[-0.02rem] sm:tracking-[-0.025rem] md:tracking-[-0.03rem] lg:tracking-[-0.0375rem] font-manrope">
            <span className="text-gray-400 font-semibold">Proof you can</span>{' '}
            <span className="text-white font-extrabold">trust.</span>
          </h2>
          <p className="text-[0.875rem] sm:text-[1rem] md:text-[1.0625rem] lg:text-[1.125rem] text-white/80 max-w-[320px] sm:max-w-[500px] md:max-w-[650px] lg:max-w-[795px] mx-auto font-normal leading-[1.4rem] sm:leading-[1.6rem] md:leading-[1.7rem] lg:leading-[1.8rem] tracking-[-0.015rem] sm:tracking-[-0.018rem] md:tracking-[-0.019rem] lg:tracking-[-0.02025rem] font-manrope px-4 sm:px-6 lg:px-0">
            Run every study without recruiting delays - always-on, human-like users in one platform.
          </p>
        </div>

        {/* Metrics cards with background glow */}
        <div className="relative mt-14 lg:mt-20">
          {/* Yellow glow background behind all cards - subtle */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-full h-full relative">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[200px] bg-yellow-500/[0.04] blur-[120px] rounded-full" />
            </div>
          </div>

          {/* Cards container */}
          <div className="relative flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-[50px] items-center justify-center">
            {/* Card 1 - Human-Like Accuracy */}
            <div className="bg-[#0e0e0e] flex flex-col h-[200px] sm:h-[230px] md:h-[260px] lg:h-[290px] items-center justify-center relative rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-none lg:w-[475px]">
              <div aria-hidden="true" className="absolute border border-[rgba(247,208,3,0.2)] border-solid inset-0 pointer-events-none rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] shadow-[0px_4px_150px_0px_rgba(247,208,3,0.08)]" />
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 lg:gap-6 items-center justify-start relative w-full px-4 sm:px-6 md:px-8 lg:px-0 lg:w-[388px]">
              <div className="font-manrope font-extrabold h-[60px] sm:h-[75px] md:h-[90px] lg:h-[109px] flex flex-col justify-center text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[100px] text-center text-white tracking-[-0.5px] sm:tracking-[-0.75px] lg:tracking-[-1px] w-full leading-[2.5rem] sm:leading-[3rem] md:leading-[4rem] lg:leading-[56px]">
                90%
              </div>
              <div className="flex flex-col gap-1 sm:gap-2 lg:gap-3 items-center justify-start text-center w-full">
                <h3 className="font-manrope font-semibold text-[16px] sm:text-[18px] lg:text-[20px] text-white leading-[22px] sm:leading-[26px] lg:leading-[30px]">
                  Human-Like Accuracy
                </h3>
                <p className="font-manrope font-normal text-[14px] sm:text-[16px] lg:text-[18px] text-white/80 w-full leading-[20px] sm:leading-[24px] lg:leading-[30px]">
                  Validated against real user behavior
                </p>
              </div>
            </div>
          </div>

            {/* Card 2 - Minute Turnaround */}
            <div className="bg-[#0e0e0e] flex flex-col h-[200px] sm:h-[230px] md:h-[260px] lg:h-[290px] items-center justify-center relative rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-none lg:w-[474px]">
              <div aria-hidden="true" className="absolute border border-[rgba(247,208,3,0.2)] border-solid inset-0 pointer-events-none rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] shadow-[0px_4px_150px_0px_rgba(247,208,3,0.08)]" />
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 lg:gap-6 items-center justify-start relative w-full px-4 sm:px-6 md:px-8 lg:px-0 lg:w-[388px]">
              <div className="font-manrope font-extrabold h-[60px] sm:h-[75px] md:h-[90px] lg:h-[109px] flex flex-col justify-center text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[100px] text-center text-white tracking-[-0.5px] sm:tracking-[-0.75px] lg:tracking-[-1px] w-full leading-[2.5rem] sm:leading-[3rem] md:leading-[4rem] lg:leading-[56px]">
                30
              </div>
              <div className="flex flex-col gap-1 sm:gap-2 lg:gap-3 items-center justify-start text-center w-full">
                <h3 className="font-manrope font-semibold text-[16px] sm:text-[18px] lg:text-[20px] text-white leading-[22px] sm:leading-[26px] lg:leading-[30px]">
                  Minute Turnaround
                </h3>
                <p className="font-manrope font-normal text-[14px] sm:text-[16px] lg:text-[18px] text-white/80 w-full leading-[20px] sm:leading-[24px] lg:leading-[30px]">
                  Rapid insights that match your product velocity.
                </p>
              </div>
            </div>
          </div>

            {/* Card 3 - Cheaper */}
            <div className="bg-[#0e0e0e] flex flex-col h-[200px] sm:h-[230px] md:h-[260px] lg:h-[290px] items-center justify-center relative rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-none lg:w-[475px]">
              <div aria-hidden="true" className="absolute border border-[rgba(247,208,3,0.2)] border-solid inset-0 pointer-events-none rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] shadow-[0px_4px_150px_0px_rgba(247,208,3,0.08)]" />
            <div className="flex flex-col gap-[12px] sm:gap-[14px] md:gap-[16px] lg:gap-[18px] items-center justify-start text-center w-full px-4 sm:px-6 md:px-8 lg:px-0 lg:w-[388px]">
              <div className="font-manrope font-extrabold h-[60px] sm:h-[75px] md:h-[90px] lg:h-[109px] flex flex-col justify-center text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[100px] text-white tracking-[-0.5px] sm:tracking-[-0.75px] lg:tracking-[-1px] w-full leading-[2.5rem] sm:leading-[3rem] md:leading-[4rem] lg:leading-[56px]">
                90%
              </div>
              <h3 className="font-manrope font-semibold text-[16px] sm:text-[18px] lg:text-[20px] text-white leading-[22px] sm:leading-[26px] lg:leading-[30px]">
                Cheaper
              </h3>
              <p className="font-manrope font-normal text-[14px] sm:text-[16px] lg:text-[18px] text-white/80 w-full leading-[20px] sm:leading-[24px] lg:leading-[30px]">
                Compared to agencies and traditional methods.
              </p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}