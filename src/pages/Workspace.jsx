import React from 'react';

function Workspace() {
  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="w-1/2 border-r border-outline-variant flex flex-col relative bg-surface canvas-grid">
        <div className="absolute top-md left-md z-10 flex flex-col gap-xs">
          <div className="flex items-center gap-sm bg-white border border-outline-variant p-xs rounded shadow-sm">
            <span className="w-3 h-3 bg-yellow-400 rounded-sm"></span>
            <span className="text-label-sm text-on-surface">Process</span>
          </div>
          <div className="flex items-center gap-sm bg-white border border-outline-variant p-xs rounded shadow-sm">
            <span className="w-3 h-3 bg-secondary-fixed-dim rounded-sm"></span>
            <span className="text-label-sm text-on-surface">Decision</span>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-xl flex flex-col items-center custom-scrollbar">
          <div className="flex flex-col items-center gap-xl w-full max-w-md">
            <div className="px-lg py-sm bg-inverse-surface text-white rounded font-label-md text-label-md shadow-sm border border-outline">
              Initialized
            </div>
            <div className="h-8 w-[1.5px] bg-outline relative"><div className="absolute bottom-0 -left-[3.5px] border-t-4 border-t-outline border-x-4 border-x-transparent"></div></div>
            <div className="w-24 h-24 bg-secondary-fixed-dim border border-secondary flex items-center justify-center text-center p-xs rotate-45 shadow-sm">
              <span className="-rotate-45 font-label-sm text-label-sm">Validate Input Data</span>
            </div>
            <div className="h-8 w-[1.5px] bg-outline relative"><div className="absolute bottom-0 -left-[3.5px] border-t-4 border-t-outline border-x-4 border-x-transparent"></div></div>
            <div className="w-full bg-yellow-200 border-2 border-yellow-500 rounded p-md shadow-md transform hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="flex items-center justify-between mb-sm">
                <span className="font-headline-sm text-headline-sm text-on-surface">Rebalance Campus Allocation</span>
                <span className="material-symbols-outlined text-yellow-700">balance</span>
              </div>
              <p className="text-body-sm text-on-surface-variant">Redistributing resources across North and South campus clusters based on forecasted demand peaks.</p>
              <div className="mt-sm flex gap-sm">
                <span className="text-label-sm px-xs bg-yellow-400 text-on-surface">PRIORITY: HIGH</span>
                <span className="text-label-sm px-xs bg-yellow-100 text-yellow-800 border border-yellow-300">SYSTEM LOCK</span>
              </div>
            </div>
            <div className="h-8 w-[1.5px] bg-outline relative"><div className="absolute bottom-0 -left-[3.5px] border-t-4 border-t-outline border-x-4 border-x-transparent"></div></div>
            <div className="w-full bg-yellow-200 border-2 border-yellow-500 rounded p-md shadow-md transform hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="flex items-center justify-between mb-sm">
                <span className="font-headline-sm text-headline-sm text-on-surface">Allocate Time Slots</span>
                <span className="material-symbols-outlined text-yellow-700">schedule</span>
              </div>
              <p className="text-body-sm text-on-surface-variant">Mapping validated requests to available temporal windows. Enforcing 15min transition buffers.</p>
            </div>
            <div className="h-8 w-[1.5px] bg-outline relative"><div className="absolute bottom-0 -left-[3.5px] border-t-4 border-t-outline border-x-4 border-x-transparent"></div></div>
            <div className="w-28 h-28 bg-secondary-fixed-dim border border-secondary flex items-center justify-center text-center p-xs rotate-45 shadow-sm">
              <div className="-rotate-45 flex flex-col items-center">
                <span className="font-label-sm text-label-sm">Cross-Campus Needed?</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-1/2 flex flex-col bg-surface-container-lowest">
        <div className="p-lg border-b border-outline-variant">
          <div className="flex items-center justify-between mb-md">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Allocation Timeline &amp; Constraints</h2>
            <div className="flex items-center gap-sm">
              <span className="text-label-sm text-on-surface-variant">ZOOM:</span>
              <div className="flex border border-outline-variant rounded">
                <button className="px-sm py-xs bg-surface-container text-label-sm border-r border-outline-variant">1H</button>
                <button className="px-sm py-xs bg-secondary text-white text-label-sm border-r border-outline-variant">4H</button>
                <button className="px-sm py-xs bg-surface-container text-label-sm">8H</button>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-md p-md bg-secondary-container rounded border-l-4 border-secondary mb-md">
            <span className="material-symbols-outlined text-on-secondary-fixed-variant mt-xs">info</span>
            <div>
              <span className="font-bold text-on-secondary-fixed-variant block">Travel Constraints Applied</span>
              <p className="text-body-sm text-on-tertiary-fixed-variant">System has automatically calculated 35-minute transit windows for all instructors moving between Campus A and Campus B. Overlaps are highlighted.</p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar p-lg">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-surface-container-high">
                <th className="p-sm text-left border border-outline-variant font-label-md w-48 sticky left-0 z-10 bg-surface-container-high">Resource</th>
                <th className="p-sm text-center border border-outline-variant font-label-md">08:00</th>
                <th className="p-sm text-center border border-outline-variant font-label-md">10:00</th>
                <th className="p-sm text-center border border-outline-variant font-label-md">12:00</th>
                <th className="p-sm text-center border border-outline-variant font-label-md">14:00</th>
                <th className="p-sm text-center border border-outline-variant font-label-md">16:00</th>
              </tr>
            </thead>
            <tbody>
              {/* ... table rows ... */}
            </tbody>
          </table>
          <div className="mt-lg grid grid-cols-3 gap-md">
            <div className="p-md bg-white border border-outline-variant rounded flex flex-col gap-sm">
              <span className="text-label-sm text-on-surface-variant">CAMPUS A CAPACITY</span>
              <div className="flex items-end justify-between">
                <span className="font-headline-md text-headline-md">84%</span>
                <span className="material-symbols-outlined text-green-600">trending_up</span>
              </div>
              <div className="w-full bg-surface-container h-1 rounded overflow-hidden">
                <div className="bg-green-500 h-full w-[84%]"></div>
              </div>
            </div>
            <div className="p-md bg-white border border-outline-variant rounded flex flex-col gap-sm">
              <span className="text-label-sm text-on-surface-variant">CAMPUS B CAPACITY</span>
              <div className="flex items-end justify-between">
                <span className="font-headline-md text-headline-md">98%</span>
                <span className="material-symbols-outlined text-error">warning</span>
              </div>
              <div className="w-full bg-surface-container h-1 rounded overflow-hidden">
                <div className="bg-error h-full w-[98%]"></div>
              </div>
            </div>
            <div className="p-md bg-white border border-outline-variant rounded flex flex-col gap-sm">
              <span className="text-label-sm text-on-surface-variant">UNALLOCATED HOURS</span>
              <div className="flex items-end justify-between">
                <span className="font-headline-md text-headline-md">12h</span>
                <span className="material-symbols-outlined text-on-surface-variant">history</span>
              </div>
              <div className="w-full bg-surface-container h-1 rounded overflow-hidden">
                <div className="bg-secondary h-full w-[15%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Workspace;
