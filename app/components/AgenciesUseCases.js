'use client';

export default function AgenciesUseCases() {
  return (
    <section id="use-cases" className="bg-[#0e0e0e] pt-12 md:pt-16 lg:pt-24 pb-16 md:pb-24 lg:pb-32">
      <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="text-[2rem] sm:text-[2.75rem] md:text-[3.5rem] lg:text-[4rem] font-manrope leading-[2.5rem] sm:leading-[3.25rem] md:leading-[4rem] lg:leading-[4.5rem] tracking-[-0.045rem] text-center max-w-[900px] mb-4 md:mb-6">
            <span className="text-white font-extrabold">Solution / Use Cases</span>
          </h2>
          <p className="text-[1rem] sm:text-[1.125rem] lg:text-[1.25rem] text-white/80 font-normal font-manrope text-center leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.25rem] max-w-[750px] px-4 sm:px-0">
            Three ways agencies use Articos to win more pitches
          </p>
        </div>

        {/* Z-Pattern Use Cases */}
        <div className="space-y-16 md:space-y-20 lg:space-y-24">

          {/* Use Case 1: Pre-Pitch Discovery - LEFT aligned */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 relative z-20">
              <div className="inline-block">
                <span className="text-[0.875rem] font-manrope font-bold text-[#FEA502] uppercase tracking-wider bg-[#FEA502]/10 px-4 py-2 rounded-full border border-[#FEA502]/30">
                  Use Case 01
                </span>
              </div>
              <h3 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-manrope font-extrabold text-white leading-tight">
                Walk into pitches with<br />buyer insights
              </h3>
              <p className="text-[1rem] sm:text-[1.0625rem] md:text-[1.125rem] font-manrope text-white/80 leading-[1.75rem] md:leading-[2rem]">
                Find what matters before you design. Get the real jobs, triggers, and objections from your target buyers so your pitch lands.
              </p>

              {/* Input/Output/Time */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Input:
                  </div>
                  <div className="text-[1rem] font-manrope text-white/90">
                    brief + target role/industry
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Output:
                  </div>
                  <div className="text-[1rem] font-manrope text-white/90">
                    ICP snapshot, jobs/pains, buying triggers, killer quotes
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Time:
                  </div>
                  <div className="text-[1rem] font-manrope font-bold text-[#FEA502]">
                    ~30 minutes
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Element */}
            <div className="lg:col-span-5 relative z-10">
              <div className="relative bg-gradient-to-br from-[#161616] to-[#0e0e0e] border border-white/10 rounded-2xl p-8 group hover:border-[#FEA502]/30 transition-all duration-300">
                <div className="relative space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FEA502]/20 to-[#F7D003]/10 flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    </div>
                    <h4 className="text-[1.25rem] font-manrope font-bold text-white">Discovery Outputs</h4>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-5 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300 cursor-pointer group/card">
                      <div className="flex flex-col items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FEA502]/15 to-[#F7D003]/5 flex items-center justify-center">
                          <svg className="w-5 h-5 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="text-[0.9375rem] text-white/90 font-manrope font-semibold leading-snug">ICP Profile</div>
                        <div className="text-[0.75rem] text-white/60 font-manrope">Demographics & behavior</div>
                      </div>
                    </div>

                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-5 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300 cursor-pointer group/card">
                      <div className="flex flex-col items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FEA502]/15 to-[#F7D003]/5 flex items-center justify-center">
                          <svg className="w-5 h-5 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                            <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                          </svg>
                        </div>
                        <div className="text-[0.9375rem] text-white/90 font-manrope font-semibold leading-snug">Jobs to Be Done</div>
                        <div className="text-[0.75rem] text-white/60 font-manrope">Core motivations</div>
                      </div>
                    </div>

                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-5 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300 cursor-pointer group/card">
                      <div className="flex flex-col items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FEA502]/15 to-[#F7D003]/5 flex items-center justify-center">
                          <svg className="w-5 h-5 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="text-[0.9375rem] text-white/90 font-manrope font-semibold leading-snug">Pain Points</div>
                        <div className="text-[0.75rem] text-white/60 font-manrope">Friction & obstacles</div>
                      </div>
                    </div>

                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-5 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300 cursor-pointer group/card">
                      <div className="flex flex-col items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FEA502]/15 to-[#F7D003]/5 flex items-center justify-center">
                          <svg className="w-5 h-5 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="text-[0.9375rem] text-white/90 font-manrope font-semibold leading-snug">Killer Quotes</div>
                        <div className="text-[0.75rem] text-white/60 font-manrope">Proof for pitches</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Use Case 2: Problem Validation - RIGHT aligned */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 relative z-20">
              <div className="inline-block">
                <span className="text-[0.875rem] font-manrope font-bold text-[#FEA502] uppercase tracking-wider bg-[#FEA502]/10 px-4 py-2 rounded-full border border-[#FEA502]/30">
                  Use Case 02
                </span>
              </div>
              <h3 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-manrope font-extrabold text-white leading-tight">
                Problem Validation
              </h3>
              <p className="text-[1rem] sm:text-[1.0625rem] md:text-[1.125rem] font-manrope text-white/80 leading-[1.75rem] md:leading-[2rem]">
                Confirm you're solving a real, urgent pain.
              </p>

              {/* Input/Output/Time */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Input:
                  </div>
                  <div className="text-[1rem] font-manrope text-white/90">
                    problem statement + hypothesis
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Ask:
                  </div>
                  <div className="text-[1rem] font-manrope text-white/90">
                    frequency, severity, priority vs. other pains, willingness to act
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Output:
                  </div>
                  <div className="text-[1rem] font-manrope text-white/90">
                    severity score, proof quotes, segments to prioritize
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Time:
                  </div>
                  <div className="text-[1rem] font-manrope font-bold text-[#FEA502]">
                    ~30 minutes
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Element */}
            <div className="lg:col-span-5 relative z-10">
              <div className="relative bg-gradient-to-br from-[#161616] to-[#0e0e0e] border border-white/10 rounded-2xl p-8 group hover:border-[#FEA502]/30 transition-all duration-300">
                <div className="relative space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FEA502]/20 to-[#F7D003]/10 flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h4 className="text-[1.25rem] font-manrope font-bold text-white">Validation Metrics</h4>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-4 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#FEA502]"></div>
                          <div className="text-[0.9375rem] text-white/90 font-manrope font-semibold">Frequency</div>
                        </div>
                        <div className="text-[1.25rem] font-bold text-[#FEA502] font-manrope">8.7</div>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#FEA502] to-[#F7D003] w-[87%] rounded-full transition-all duration-500"></div>
                      </div>
                      <div className="text-[0.75rem] text-white/60 font-manrope mt-2">How often problem occurs</div>
                    </div>

                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-4 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#F7D003]"></div>
                          <div className="text-[0.9375rem] text-white/90 font-manrope font-semibold">Severity</div>
                        </div>
                        <div className="text-[1.25rem] font-bold text-[#F7D003] font-manrope">9.2</div>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#FEA502] to-[#F7D003] w-[92%] rounded-full transition-all duration-500"></div>
                      </div>
                      <div className="text-[0.75rem] text-white/60 font-manrope mt-2">Pain intensity level</div>
                    </div>

                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-4 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#FEA502]"></div>
                          <div className="text-[0.9375rem] text-white/90 font-manrope font-semibold">Urgency</div>
                        </div>
                        <div className="text-[1.25rem] font-bold text-[#FEA502] font-manrope">8.5</div>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#FEA502] to-[#F7D003] w-[85%] rounded-full transition-all duration-500"></div>
                      </div>
                      <div className="text-[0.75rem] text-white/60 font-manrope mt-2">Need for immediate solution</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Use Case 3: Landing Page Review - LEFT aligned */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 relative z-20">
              <div className="inline-block">
                <span className="text-[0.875rem] font-manrope font-bold text-[#FEA502] uppercase tracking-wider bg-[#FEA502]/10 px-4 py-2 rounded-full border border-[#FEA502]/30">
                  Use Case 03
                </span>
              </div>
              <h3 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-manrope font-extrabold text-white leading-tight">
                Launch campaigns backed<br />by user feedback
              </h3>
              <p className="text-[1rem] sm:text-[1.0625rem] md:text-[1.125rem] font-manrope text-white/80 leading-[1.75rem] md:leading-[2rem]">
                Check clarity, trust, and CTA strength on the page you'll show. Cut revision cycles and walk in with proof.
              </p>

              {/* Input/Output/Time */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Input:
                  </div>
                  <div className="text-[1rem] font-manrope text-white/90">
                    URL/screenshot + page goal
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Output:
                  </div>
                  <div className="text-[1rem] font-manrope text-white/90">
                    prioritized fixes, trust gaps, message hierarchy, quote pack
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-[0.875rem] font-manrope font-semibold text-[#FEA502] min-w-[80px]">
                    Time:
                  </div>
                  <div className="text-[1rem] font-manrope font-bold text-[#FEA502]">
                    ~30 minutes
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Element */}
            <div className="lg:col-span-5 relative z-10">
              <div className="relative bg-gradient-to-br from-[#161616] to-[#0e0e0e] border border-white/10 rounded-2xl p-8 group hover:border-[#FEA502]/30 transition-all duration-300">
                <div className="relative space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FEA502]/20 to-[#F7D003]/10 flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h4 className="text-[1.25rem] font-manrope font-bold text-white">Page Analysis</h4>
                  </div>

                  <div className="space-y-4">
                    {/* Clarity Score */}
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-5 hover:border-[#4ADE80]/20 hover:bg-[#0e0e0e] transition-all duration-300 cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#4ADE80]/15 to-[#22C55E]/5 flex items-center justify-center">
                            <svg className="w-5 h-5 text-[#4ADE80]" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-[1rem] text-white/90 font-manrope font-semibold">Message Clarity</div>
                            <div className="text-[0.75rem] text-white/60 font-manrope">Easy to understand</div>
                          </div>
                        </div>
                        <div className="text-[1.75rem] font-bold text-[#4ADE80] font-manrope">7.8</div>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#4ADE80] to-[#22C55E] w-[78%] rounded-full"></div>
                      </div>
                    </div>

                    {/* Trust Signals Score */}
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-5 hover:border-[#EF4444]/20 hover:bg-[#0e0e0e] transition-all duration-300 cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#EF4444]/15 to-[#DC2626]/5 flex items-center justify-center">
                            <svg className="w-5 h-5 text-[#EF4444]" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-[1rem] text-white/90 font-manrope font-semibold">Trust Signals</div>
                            <div className="text-[0.75rem] text-white/60 font-manrope">Credibility markers</div>
                          </div>
                        </div>
                        <div className="text-[1.75rem] font-bold text-[#EF4444] font-manrope">4.2</div>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#EF4444] to-[#DC2626] w-[42%] rounded-full"></div>
                      </div>
                    </div>

                    {/* CTA Strength Score */}
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-5 hover:border-[#FEA502]/20 hover:bg-[#0e0e0e] transition-all duration-300 cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FEA502]/15 to-[#F7D003]/5 flex items-center justify-center">
                            <svg className="w-5 h-5 text-[#FEA502]" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-[1rem] text-white/90 font-manrope font-semibold">CTA Strength</div>
                            <div className="text-[0.75rem] text-white/60 font-manrope">Action clarity</div>
                          </div>
                        </div>
                        <div className="text-[1.75rem] font-bold text-[#FEA502] font-manrope">8.9</div>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#FEA502] to-[#F7D003] w-[89%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
