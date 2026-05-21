import React from 'react';

function Dashboard() {
  return (
    <div className="p-lg max-w-[1440px] mx-auto">
      <div className="flex justify-between items-end mb-lg">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Scheduling Engine Status</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-xs">Batch Process ID: NEX-8821-Q4 | Runtime: 04:12:05</p>
        </div>
        <div className="flex gap-md">
          <button className="bg-surface-container-lowest border border-outline px-md py-sm rounded-lg font-label-md text-label-md flex items-center gap-xs hover:bg-surface-container-low transition-colors">
            <span className="material-symbols-outlined text-[18px]">file_download</span> Export Report
          </button>
          <button className="bg-secondary text-on-secondary px-md py-sm rounded-lg font-label-md text-label-md flex items-center gap-xs hover:bg-opacity-90 transition-colors">
            <span className="material-symbols-outlined text-[18px]">play_arrow</span> Force Re-run
          </button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-gutter">
        <div className="col-span-8 bg-white border border-outline-variant rounded-xl p-md h-[720px] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-headline-sm text-headline-sm">Process Execution Flow</h3>
            <div className="flex gap-sm">
              <span className="px-sm py-xs bg-green-100 text-green-800 rounded font-label-sm text-label-sm uppercase">Optimizing</span>
            </div>
          </div>
          <div className="flex-1 bg-surface-container-lowest rounded-lg dot-grid relative overflow-auto p-xl border border-outline-variant/30">
            <div className="flex flex-col items-center space-y-xl min-w-[600px] py-xl">
              <div className="px-lg py-sm bg-white border border-outline rounded-full text-label-md font-label-md shadow-sm">initialized</div>
              <div className="w-px h-12 bg-outline-variant"></div>
              <div className="relative flex flex-col items-center">
                <div className="w-24 h-24 rotate-45 border border-outline bg-blue-50 flex items-center justify-center">
                  <span className="rotate-[-45deg] text-center font-label-sm leading-tight">Validate<br />Input</span>
                </div>
                <div className="absolute -right-24 top-1/2 -translate-y-1/2 flex items-center">
                  <div className="w-16 h-px bg-outline-variant"></div>
                  <span className="ml-xs text-[10px] font-label-sm text-error">invalid</span>
                </div>
              </div>
              <div className="w-px h-12 bg-outline-variant"></div>
              <div className="px-xl py-md bg-white border border-outline rounded shadow-sm flex flex-col items-center">
                <span className="font-label-md text-label-md text-on-surface">Query Available Instructors</span>
                <div className="w-full h-1 bg-surface-container mt-sm rounded overflow-hidden">
                  <div className="w-full h-full bg-green-500"></div>
                </div>
              </div>
              <div className="w-px h-12 bg-outline-variant"></div>
              <div className="px-xl py-md bg-white border border-outline rounded shadow-sm">
                <span className="font-label-md text-label-md">Calculate Subject Demand</span>
              </div>
              <div className="w-px h-12 bg-outline-variant"></div>
              <div className="relative flex flex-col items-center">
                <div className="px-xl py-md bg-secondary text-on-secondary rounded shadow-lg active-node flex items-center gap-md">
                  <span className="material-symbols-outlined status-pulse">sync</span>
                  <span className="font-label-md text-label-md font-bold uppercase tracking-wider">Optimization Engine Running</span>
                </div>
                <div className="absolute -left-32 top-1/2 -translate-y-1/2 text-right">
                  <span className="text-[10px] font-label-sm text-on-surface-variant italic">Refining 142<br />constraints...</span>
                </div>
              </div>
              <div className="w-px h-12 border-l border-dashed border-outline-variant"></div>
              <div className="px-xl py-md bg-surface-container-low border border-dashed border-outline rounded text-outline-variant opacity-60">
                <span className="font-label-md text-label-md">Commit to Database</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-4 flex flex-col gap-gutter">
          <div className="bg-white border border-outline-variant rounded-xl p-md">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-secondary">verified_user</span>
              <h4 className="font-headline-sm text-[16px] font-bold">Input Validation</h4>
            </div>
            <div className="space-y-md">
              <div className="flex justify-between items-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">Schema Integrity</span>
                <span className="font-label-md text-label-md text-green-600">PASS</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">Resource Conflicts</span>
                <span className="font-label-md text-label-md text-error">12 DETECTED</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">Timestamp Alignment</span>
                <span className="font-label-md text-label-md text-on-surface">98.2%</span>
              </div>
            </div>
            <button className="w-full mt-md py-2 border border-outline-variant rounded hover:bg-surface-container-low transition-colors font-label-sm text-label-sm">VIEW DETAILED LOGS</button>
          </div>
          <div className="bg-white border border-outline-variant rounded-xl p-md">
            <h4 className="font-headline-sm text-[16px] font-bold mb-md">Resource Allocation</h4>
            <div className="grid grid-cols-2 gap-md">
              <div className="flex flex-col items-center">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle className="text-surface-container-high" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                    <circle className="text-secondary" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="60" strokeWidth="8"></circle>
                  </svg>
                  <span className="absolute font-label-md text-label-md font-bold">78%</span>
                </div>
                <span className="mt-sm font-label-sm text-label-sm text-on-surface-variant uppercase">Demand</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle className="text-surface-container-high" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                    <circle className="text-on-tertiary-fixed-variant" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="140" strokeWidth="8"></circle>
                  </svg>
                  <span className="absolute font-label-md text-label-md font-bold">42%</span>
                </div>
                <span className="mt-sm font-label-sm text-label-sm text-on-surface-variant uppercase">Capacity</span>
              </div>
            </div>
            <p className="mt-md font-body-sm text-body-sm text-on-surface-variant italic text-center">Current imbalance detected in South Campus Wing B</p>
          </div>
          <div className="bg-white border border-outline-variant rounded-xl p-md flex-1">
            <div className="flex justify-between items-center mb-md">
              <h4 className="font-headline-sm text-[16px] font-bold">Active Conflicts</h4>
              <span className="bg-error-container text-on-error-container px-sm py-xs rounded font-label-sm text-label-sm">High Priority</span>
            </div>
            <div className="space-y-sm overflow-y-auto max-h-[220px] pr-xs">
              <div className="p-sm bg-surface-container-low rounded border-l-4 border-error">
                <div className="flex justify-between items-start">
                  <span className="font-label-md text-label-md font-bold">Room Overflow</span>
                  <span className="font-label-sm text-label-sm opacity-50">#RM-404</span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-xs">Lecture Hall A-1 exceeds capacity by 12 students for "Adv. Robotics".</p>
              </div>
              <div className="p-sm bg-surface-container-low rounded border-l-4 border-error">
                <div className="flex justify-between items-start">
                  <span className="font-label-md text-label-md font-bold">Staff Double-Book</span>
                  <span className="font-label-sm text-label-sm opacity-50">#ST-912</span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-xs">Dr. Aris Thorne scheduled in two campuses at 09:00 AM.</p>
              </div>
              <div className="p-sm bg-surface-container-low rounded border-l-4 border-on-tertiary-fixed-variant">
                <div className="flex justify-between items-start">
                  <span className="font-label-md text-label-md font-bold">Travel Violation</span>
                  <span className="font-label-sm text-label-sm opacity-50">#TV-008</span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-xs">Insufficient transit time (8m) between Campus North and East.</p>
              </div>
            </div>
            <button className="w-full mt-md py-2 text-secondary hover:underline transition-all font-label-md text-label-md flex items-center justify-center gap-xs">
              MANAGE ALL IN CONFLICT CENTER <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-gutter mt-gutter">
        <div className="col-span-12 bg-primary-container text-white rounded-xl p-lg flex items-center justify-between overflow-hidden relative">
          <div className="relative z-10">
            <h4 className="font-headline-sm text-headline-sm text-white">Resource Allocation Optimization in Progress</h4>
            <p className="text-on-primary-container mt-xs font-body-md max-w-2xl">The engine is currently calculating optimal distribution for 1,200 faculty members across 4 main campuses. Expected completion in ~14 minutes.</p>
          </div>
          <div className="relative z-10 flex gap-md">
            <div className="text-center">
              <div className="text-headline-md font-bold text-secondary-fixed">84%</div>
              <div className="font-label-sm uppercase text-on-primary-container">Compute Load</div>
            </div>
            <div className="w-px h-12 bg-outline-variant/30 self-center"></div>
            <div className="text-center">
              <div className="text-headline-md font-bold text-secondary-fixed">12.4k</div>
              <div className="font-label-sm uppercase text-on-primary-container">Nodes Scanned</div>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
            <div className="w-full h-full border-l border-b border-white rotate-12 transform scale-150"></div>
          </div>
        </div>
      </div>
      <button className="fixed bottom-lg right-lg h-14 w-14 bg-secondary text-on-secondary rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
        <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>add</span>
      </button>
    </div>
  );
}

export default Dashboard;
