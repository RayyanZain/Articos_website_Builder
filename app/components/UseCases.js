'use client';

import { useState } from 'react';

export default function UseCases() {
  const [activeTab, setActiveTab] = useState('user-interviews');

  return (
    <section id="use-cases" className="bg-[#161616] pt-8 md:pt-12 lg:pt-20 pb-12 md:pb-20 lg:pb-32">
      <div className="max-w-[1308px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 md:mb-[70px]">
          <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.75rem] font-manrope leading-[2.5rem] sm:leading-[3rem] md:leading-[3.5rem] lg:leading-[4.0625rem] tracking-[-0.0375rem] text-center max-w-[647px] mb-4 md:mb-8">
            <span className="text-[#9CA3AF] font-semibold">Do more with </span>
            <span className="text-white font-[800]">continuous discovery</span>
          </h2>
          <p className="text-[0.875rem] sm:text-[1rem] lg:text-[1.125rem] text-white/80 font-[400] font-manrope text-center leading-[1.4rem] sm:leading-[1.6rem] lg:leading-[1.8rem] tracking-[-0.02025rem] max-w-[795px] mb-8 md:mb-12 px-4 sm:px-0">
            Run every study without recruiting delays - always-on, human-like users in one platform.
          </p>

          {/* Tab Navigation */}
          <div className="relative w-full max-w-[732px] pb-1 sm:pb-2">
              {/* Mobile Tab Navigation - Apple Style Segmented Control */}
              <div className="sm:hidden w-full px-4">
                <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-1 flex relative">
                  {/* Active Indicator Background */}
                  <div
                    className="absolute h-[calc(100%-8px)] w-[calc(33.333%-4px)] bg-gradient-to-r from-[#FEA502] to-[#F7CA03] rounded-lg transition-transform duration-300 ease-out"
                    style={{
                      transform: `translateX(${
                        activeTab === 'user-interviews' ? '0%' :
                        activeTab === 'messaging' ? 'calc(100% + 4px)' :
                        'calc(200% + 8px)'
                      })`
                    }}
                  />

                  {/* User Interviews Tab */}
                  <button
                    onClick={() => setActiveTab('user-interviews')}
                    className={`relative z-10 flex-1 py-3 px-2 rounded-lg transition-colors duration-300 ${
                      activeTab === 'user-interviews' ? 'text-black' : 'text-[#9CA3AF]'
                    } cursor-pointer`}
                  >
                    <div className="flex flex-col items-center justify-center gap-0.5">
                      <span className="text-[0.75rem] font-manrope font-[600] leading-tight text-center">User</span>
                      <span className="text-[0.75rem] font-manrope font-[600] leading-tight text-center">Interviews</span>
                    </div>
                  </button>

                  {/* Divider */}
                  <div className={`w-[1px] bg-[#2a2a2a] my-2 transition-opacity duration-300 ${
                    activeTab === 'user-interviews' || activeTab === 'messaging' ? 'opacity-0' : 'opacity-100'
                  }`} />

                  {/* Messaging Tab */}
                  <button
                    onClick={() => setActiveTab('messaging')}
                    className={`relative z-10 flex-1 py-3 px-2 rounded-lg transition-colors duration-300 ${
                      activeTab === 'messaging' ? 'text-black' : 'text-[#9CA3AF]'
                    } cursor-pointer`}
                  >
                    <div className="flex flex-col items-center justify-center gap-0">
                      <span className="text-[0.7rem] font-manrope font-[600] leading-tight text-center">Messaging</span>
                      <span className="text-[0.7rem] font-manrope font-[600] leading-tight text-center">Experimen-</span>
                      <span className="text-[0.7rem] font-manrope font-[600] leading-tight text-center">tation</span>
                      <span className={`text-[0.5rem] font-manrope font-[600] mt-0.5 text-center ${
                        activeTab === 'messaging' ? 'text-black/70' : 'text-[#FEA502]'
                      }`}>Soon</span>
                    </div>
                  </button>

                  {/* Divider */}
                  <div className={`w-[1px] bg-[#2a2a2a] my-2 transition-opacity duration-300 ${
                    activeTab === 'messaging' || activeTab === 'experience-testing' ? 'opacity-0' : 'opacity-100'
                  }`} />

                  {/* Experience Testing Tab */}
                  <button
                    onClick={() => setActiveTab('experience-testing')}
                    className={`relative z-10 flex-1 py-3 px-2 rounded-lg transition-colors duration-300 ${
                      activeTab === 'experience-testing' ? 'text-black' : 'text-[#9CA3AF]'
                    } cursor-pointer`}
                  >
                    <div className="flex flex-col items-center justify-center gap-0.5">
                      <span className="text-[0.75rem] font-manrope font-[600] leading-tight text-center">Experience</span>
                      <span className="text-[0.75rem] font-manrope font-[600] leading-tight text-center">Testing</span>
                      <span className={`text-[0.5rem] font-manrope font-[600] mt-0.5 text-center ${
                        activeTab === 'experience-testing' ? 'text-black/70' : 'text-[#FEA502]'
                      }`}>Soon</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Desktop Tab Navigation - Keep existing */}
              <div className="hidden sm:flex items-center justify-center gap-6 md:gap-8 lg:gap-12 relative">
                {/* User Interviews Tab */}
                <div className="relative">
                  <button
                    onClick={() => setActiveTab('user-interviews')}
                    className={`text-[1rem] sm:text-[1.125rem] md:text-[1.25rem] font-manrope font-[600] leading-[1.5rem] sm:leading-[1.6875rem] md:leading-[1.875rem] transition-colors cursor-pointer text-center pb-2 ${
                      activeTab === 'user-interviews' ? 'text-white' : 'text-[#9CA3AF]'
                    }`}
                  >
                    User Interviews
                  </button>
                  {activeTab === 'user-interviews' && (
                    <svg className="absolute bottom-0 left-0 w-full" height="4" viewBox="0 0 145 4" fill="none" preserveAspectRatio="none">
                      <path d="M2 2H143" stroke="url(#gradient-user-interviews)" strokeWidth="3" strokeLinecap="round"/>
                      <defs>
                        <linearGradient id="gradient-user-interviews" x1="2" y1="2.5" x2="143" y2="2.5" gradientUnits="userSpaceOnUse">
                          <stop offset="0.0576923" stopColor="#F7D003" stopOpacity="0.2"/>
                          <stop offset="1" stopColor="#FEA502"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  )}
                </div>

                {/* Messaging Experimentation Tab */}
                <div className="relative pt-6">
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[#FEA502] text-[0.75rem] sm:text-[0.875rem] font-manrope font-normal leading-normal text-center whitespace-nowrap">
                    Coming Soon
                  </span>
                  <button
                    onClick={() => setActiveTab('messaging')}
                    className={`text-[1rem] sm:text-[1.125rem] md:text-[1.25rem] font-manrope font-semibold leading-[1.5rem] sm:leading-[1.6875rem] md:leading-[1.875rem] transition-colors cursor-pointer text-center pb-2 ${
                      activeTab === 'messaging' ? 'text-white' : 'text-[#9CA3AF]'
                    }`}
                  >
                    Messaging Experimentation
                  </button>
                  {activeTab === 'messaging' && (
                    <svg className="absolute bottom-0 left-0 w-full" height="4" viewBox="0 0 145 4" fill="none" preserveAspectRatio="none">
                      <path d="M2 2H143" stroke="url(#gradient-messaging)" strokeWidth="3" strokeLinecap="round"/>
                      <defs>
                        <linearGradient id="gradient-messaging" x1="2" y1="2.5" x2="143" y2="2.5" gradientUnits="userSpaceOnUse">
                          <stop offset="0.0576923" stopColor="#F7D003" stopOpacity="0.2"/>
                          <stop offset="1" stopColor="#FEA502"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  )}
                </div>

                {/* Experience Testing Tab */}
                <div className="relative pt-6">
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[#FEA502] text-[0.75rem] sm:text-[0.875rem] font-manrope font-normal leading-normal text-center whitespace-nowrap">
                    Coming Soon
                  </span>
                  <button
                    onClick={() => setActiveTab('experience-testing')}
                    className={`text-[1rem] sm:text-[1.125rem] md:text-[1.25rem] font-manrope font-semibold leading-[1.5rem] sm:leading-[1.6875rem] md:leading-[1.875rem] transition-colors cursor-pointer text-center pb-2 ${
                      activeTab === 'experience-testing' ? 'text-white' : 'text-[#9CA3AF]'
                    }`}
                  >
                    Experience Testing
                  </button>
                  {activeTab === 'experience-testing' && (
                    <svg className="absolute bottom-0 left-0 w-full" height="4" viewBox="0 0 145 4" fill="none" preserveAspectRatio="none">
                      <path d="M2 2H143" stroke="url(#gradient-experience-testing)" strokeWidth="3" strokeLinecap="round"/>
                      <defs>
                        <linearGradient id="gradient-experience-testing" x1="2" y1="2.5" x2="143" y2="2.5" gradientUnits="userSpaceOnUse">
                          <stop offset="0.0576923" stopColor="#F7D003" stopOpacity="0.2"/>
                          <stop offset="1" stopColor="#FEA502"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </div>

        {/* Content Area */}
        <div className="bg-[#0e0e0e] rounded-[20px] md:rounded-[30px] shadow-[0px_4px_27.8px_0px_rgba(0,0,0,0.15)] p-6 md:p-8 lg:p-[43.635px] min-h-[500px]">
          {/* User Interviews Content */}
          {activeTab === 'user-interviews' && (
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 items-center justify-center">
              {/* Left Content - Responsive */}
              <div className="flex-1 lg:max-w-[48%]">
                <div className="flex flex-col gap-6 md:gap-8">
                  <div className="flex flex-col gap-2 md:gap-3 text-white">
                    <h3 className="text-[32px] md:text-[40px] xl:text-[3rem] font-manrope font-extrabold leading-[40px] md:leading-[48px] xl:leading-[3.5rem] tracking-[-0.03rem] text-white">
                      User Interviews
                    </h3>
                    <p className="text-[16px] md:text-[18px] xl:text-[1.25rem] font-manrope font-semibold leading-[24px] md:leading-[27px] xl:leading-[1.875rem] text-white">
                      Always-on, human-like personas to run interviews instantly.
                    </p>
                  </div>
                  <p className="text-[14px] md:text-[16px] xl:text-[1.125rem] font-manrope font-normal text-white/80 leading-[22px] md:leading-[26px] xl:leading-[1.875rem]">
                    Articos gives you always-on, human-like personas to run usability tests instantly. No recruiting, no scheduling - just rapid feedback on flows, copy, and designs so you can iterate with confidence.
                  </p>
                </div>
              </div>

              {/* Right Chat Interface - Responsive */}
              <div className="w-full lg:flex-1 lg:max-w-[48%]">
                <div className="relative w-full min-h-[350px] bg-[#1f262b] rounded-[16px] border border-[rgba(247,208,3,0.2)] shadow-[0px_4px_150px_0px_rgba(247,208,3,0.15)]">
                  <div className="p-4 md:p-6">
                    {/* Interviewer Message */}
                    <div className="bg-black rounded-[10.761px] border-l-[5.381px] border-blue-400 p-4 mb-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-[26px] h-[26px] bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 6.5C7.10457 6.5 8 5.60457 8 4.5C8 3.39543 7.10457 2.5 6 2.5C4.89543 2.5 4 3.39543 4 4.5C4 5.60457 4.89543 6.5 6 6.5Z" fill="white"/>
                            <path d="M6 7.5C3.79086 7.5 2 9.29086 2 11.5H10C10 9.29086 8.20914 7.5 6 7.5Z" fill="white"/>
                          </svg>
                        </div>
                        <span className="text-white text-[14px] font-inter font-medium">
                          Interviewer
                        </span>
                      </div>
                      <p className="text-[#c4c5c5] text-[14px] font-manrope ml-[34px]">
                        &ldquo;What&apos;s your biggest challenge with current design tools?&rdquo;
                      </p>
                    </div>

                    {/* Sarah's Response */}
                    <div className="bg-black rounded-[10.761px] border-l-[5.381px] border-[#94ffbb] p-4 mb-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-[32px] h-[32px] rounded-full overflow-hidden flex-shrink-0">
                          <img
                            src="/Sarah.jpg"
                            alt="Sarah"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="text-white text-[14px] font-inter font-medium">
                          Sarah, Designer
                        </span>
                      </div>
                      <p className="text-[#c4c5c5] text-[14px] font-manrope ml-[40px]">
                        &ldquo;Getting user feedback fast enough to keep up with our sprint cycles. We often ship without proper validation.&rdquo;
                      </p>
                    </div>

                    {/* Mike's Response */}
                    <div className="bg-black rounded-[10.761px] border-l-[5.381px] border-[#94ffbb] p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-[32px] h-[32px] rounded-full overflow-hidden flex-shrink-0">
                          <img
                            src="/Mike.jpg"
                            alt="Mike"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="text-white text-[14px] font-inter font-medium">
                          Mike, Developer
                        </span>
                      </div>
                      <p className="text-[#c4c5c5] text-[14px] font-manrope ml-[40px]">
                        &ldquo;The disconnect between what we build and what users actually need. Research takes too long.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Experience Testing Content */}
          {activeTab === 'experience-testing' && (
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 items-center justify-center">
              {/* Left Content */}
              <div className="flex-1 lg:max-w-[48%]">
                <div className="flex flex-col gap-6 md:gap-8">
                  <div className="flex flex-col gap-2 md:gap-3 text-white">
                    <h3 className="text-[32px] md:text-[40px] xl:text-[3rem] font-manrope font-extrabold leading-[40px] md:leading-[48px] xl:leading-[3.5rem] tracking-[-0.03rem] text-white">
                      Experience Testing
                    </h3>
                    <p className="text-[16px] md:text-[18px] xl:text-[1.25rem] font-manrope font-semibold leading-[24px] md:leading-[27px] xl:leading-[1.875rem] text-white">
                      See where users struggle before you ship.
                    </p>
                  </div>
                  <p className="text-[14px] md:text-[16px] xl:text-[1.125rem] font-manrope font-normal text-white/80 leading-[22px] md:leading-[26px] xl:leading-[1.875rem]">
                    Articos helps you test end-to-end flows instantly with always-available virtual users. Identify pain points, validate fixes, and refine your product experience without waiting for live user studies.
                  </p>
                </div>
              </div>

              {/* Right Testing Interface */}
              <div className="w-full lg:flex-1 lg:max-w-[48%]">
                <div className="relative w-full min-h-[280px] bg-[#1f262b] rounded-[16px] border border-[rgba(247,208,3,0.2)] shadow-[0px_4px_150px_0px_rgba(247,208,3,0.15)]">
                  <div className="p-4 md:p-6">
                    <div className="bg-neutral-900 rounded-[8px] p-4">
                      {/* Browser Controls */}
                      <div className="flex gap-2 mb-6">
                        <div className="w-[12px] h-[12px] bg-red-400 rounded-full" />
                        <div className="w-[12px] h-[12px] bg-yellow-400 rounded-full" />
                        <div className="w-[12px] h-[12px] bg-green-400 rounded-full" />
                      </div>

                      {/* Task List */}
                      <div className="flex flex-col gap-3">
                        {/* Task 1 - Completed */}
                        <div className="bg-black rounded-[8px] border-l-[4px] border-[#94ffbb] p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-[12px] h-[12px] bg-[#94ffbb] rounded-full flex-shrink-0" />
                            <span className="text-gray-50 text-[14px] font-inter">
                              Task 1: Find pricing
                            </span>
                          </div>
                          <span className="text-green-600 text-[12px] font-inter whitespace-nowrap ml-2 flex-shrink-0">
                            ✓ Completed
                          </span>
                        </div>

                        {/* Task 2 - Issues Found */}
                        <div className="bg-black rounded-[8px] border-l-[4px] border-[#ff8282] p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-[12px] h-[12px] bg-[#ff8282] rounded-full flex-shrink-0" />
                            <span className="text-gray-50 text-[14px] font-inter">
                              Task 2: Sign up flow
                            </span>
                          </div>
                          <span className="text-[#ff8282] text-[12px] font-inter whitespace-nowrap ml-2 flex-shrink-0">
                            ⚠ Issues found
                          </span>
                        </div>

                        {/* Task 3 - Pending */}
                        <div className="bg-black rounded-[8px] border-l-[4px] border-[#fab260] p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-[12px] h-[12px] bg-[#fab260] rounded-full flex-shrink-0" />
                            <span className="text-gray-50 text-[14px] font-inter">
                              Task 3: First use
                            </span>
                          </div>
                          <span className="text-[#fab260] text-[12px] font-inter whitespace-nowrap ml-2 flex-shrink-0">
                            Pending
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Messaging Experimentation Content */}
          {activeTab === 'messaging' && (
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 items-center justify-center">
              {/* Left Content */}
              <div className="flex-1 lg:max-w-[48%]">
                <div className="flex flex-col gap-6 md:gap-8">
                  <div className="flex flex-col gap-2 md:gap-3 text-white">
                    <h3 className="text-[32px] md:text-[40px] xl:text-[3rem] font-manrope font-extrabold leading-[40px] md:leading-[48px] xl:leading-[3.5rem] tracking-[-0.03rem] text-white">
                      Messaging<br />Experimentation
                    </h3>
                    <p className="text-[16px] md:text-[18px] xl:text-[1.25rem] font-manrope font-semibold leading-[24px] md:leading-[27px] xl:leading-[1.875rem] text-white">
                      Get rapid feedback on flows, copy, and designs.
                    </p>
                  </div>
                  <p className="text-[14px] md:text-[16px] xl:text-[1.125rem] font-manrope font-normal text-white/80 leading-[22px] md:leading-[26px] xl:leading-[1.875rem]">
                    Articos helps you compare concepts and validate messaging with always-available synthetic users. Make confident, evidence-backed decisions in hours instead of weeks, keeping your team in motion.
                  </p>
                </div>
              </div>

              {/* Right A/B Testing Interface */}
              <div className="w-full lg:flex-1 lg:max-w-[48%]">
                <div className="relative w-full min-h-[300px] bg-[#1f262b] rounded-[16px] border border-[rgba(247,208,3,0.2)] shadow-[0px_4px_150px_0px_rgba(247,208,3,0.15)]">
                  <div className="p-4 md:p-6">
                    {/* Header */}
                    <h4 className="text-white text-[16px] font-manrope font-semibold mb-6">
                      CTA Button Test Results
                    </h4>

                    {/* Test Variants Container */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      {/* Version A */}
                      <div className="flex-1 bg-black rounded-[10px] border-l-[5px] border-blue-400 p-4">
                        <p className="text-white text-center text-[14px] font-manrope font-medium mb-4">
                          Version A
                        </p>
                        <div className="flex justify-center mb-4">
                          <button className="text-[#fea502] border border-[#fea502] px-5 py-2 rounded-full text-[12px] font-manrope font-medium">
                            Start Free Trial
                          </button>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <p className="text-[#fea502] text-[12px] font-manrope">
                            Click Rate: 67%
                          </p>
                          <p className="text-[#fea502] text-[12px] font-manrope">
                            142 responses
                          </p>
                        </div>
                      </div>

                      {/* Version B - Winner */}
                      <div className="flex-1 bg-black rounded-[10px] border-l-[5px] border-[#94ffbb] p-4">
                        <p className="text-white text-center text-[14px] font-manrope font-medium mb-4">
                          Version B
                        </p>
                        <div className="flex justify-center mb-4">
                          <button className="text-[#f7d003] border border-[#f7d003] px-5 py-2 rounded-full text-[12px] font-manrope font-medium">
                            Get Started Free
                          </button>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <p className="text-[#f7d003] text-[12px] font-manrope font-semibold">
                            Click Rate: 82% ↗
                          </p>
                          <p className="text-[#f7d003] text-[12px] font-manrope">
                            138 responses
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Winner Badge */}
                    <div className="bg-black rounded-[10px] p-3">
                      <p className="text-[#94ffbb] text-[14px] font-manrope font-medium text-center">
                        Version B wins with 95% confidence
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}