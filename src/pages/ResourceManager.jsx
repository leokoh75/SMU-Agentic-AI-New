import React from 'react';

function ResourceManager() {
  return (
    <div className="grid grid-cols-12 gap-gutter">
      <div className="col-span-12 xl:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col">
        <div className="px-md py-md border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-secondary">groups</span>
            <h3 className="font-headline-sm text-headline-sm">Available Instructors</h3>
            <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm text-on-surface-variant">128 Found</span>
          </div>
          <div className="flex gap-xs">
            <button className="p-1 hover:bg-surface-container-high rounded transition-colors"><span className="material-symbols-outlined text-[20px]">filter_list</span></button>
            <button className="p-1 hover:bg-surface-container-high rounded transition-colors"><span className="material-symbols-outlined text-[20px]">download</span></button>
          </div>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="px-md py-3 font-label-md text-label-md text-outline uppercase">Instructor Name</th>
                <th className="px-md py-3 font-label-md text-label-md text-outline uppercase">Department</th>
                <th className="px-md py-3 font-label-md text-label-md text-outline uppercase">Status</th>
                <th className="px-md py-3 font-label-md text-label-md text-outline uppercase">Specialization</th>
                <th className="px-md py-3 font-label-md text-label-md text-outline uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              <tr className="hover:bg-surface-container transition-colors">
                <td className="px-md py-3">
                  <div className="flex items-center gap-sm">
                    <div className="w-8 h-8 rounded bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">AS</div>
                    <span className="font-body-md font-semibold">Dr. Alan Turing</span>
                  </div>
                </td>
                <td className="px-md py-3 text-on-surface-variant">Computer Science</td>
                <td className="px-md py-3">
                  <div className="flex items-center gap-xs text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    <span className="font-label-md">Available</span>
                  </div>
                </td>
                <td className="px-md py-3">
                  <span className="px-2 py-0.5 border border-outline-variant rounded-full text-label-sm font-label-sm text-on-surface-variant">AI / Algorithms</span>
                </td>
                <td className="px-md py-3">
                  <button className="material-symbols-outlined text-outline hover:text-secondary transition-colors">more_horiz</button>
                </td>
              </tr>
              {/* ... other rows ... */}
            </tbody>
          </table>
        </div>
        <div className="mt-auto px-md py-sm border-t border-outline-variant flex items-center justify-between bg-surface-container-low">
          <span className="font-label-sm text-label-sm text-on-surface-variant">Showing 1-10 of 128</span>
          <div className="flex gap-xs">
            <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container-high transition-colors text-label-sm font-label-sm">Previous</button>
            <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container-high transition-colors text-label-sm font-label-sm">Next</button>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-4 flex flex-col gap-gutter">
        <div className="bg-primary-container text-on-primary rounded-xl p-lg flex flex-col gap-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-lg opacity-20 scale-150">
            <span className="material-symbols-outlined text-[80px]" style={{fontVariationSettings: "'FILL' 1"}}>analytics</span>
          </div>
          <div className="z-10">
            <p className="font-label-md text-label-md text-on-primary-container mb-xs">Capacity Overview</p>
            <div className="flex items-baseline gap-sm">
              <h4 className="font-headline-lg text-headline-lg">94.2%</h4>
              <span className="text-secondary font-bold text-body-sm">↑ 1.2%</span>
            </div>
            <p className="text-body-sm text-on-primary-container mt-sm">Optimal allocation detected for the current query parameters.</p>
          </div>
          <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden z-10">
            <div className="bg-secondary h-full w-[94%]"></div>
          </div>
        </div>
        <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col">
          <div className="px-md py-md border-b border-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-secondary">apartment</span>
              <h3 className="font-headline-sm text-headline-sm">Campus Resources</h3>
            </div>
            <button className="material-symbols-outlined text-[20px] text-outline">add</button>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-md space-y-sm">
            <div className="p-md rounded-lg border border-outline-variant hover:border-secondary transition-all cursor-pointer group bg-surface-bright">
              <div className="flex items-center justify-between mb-sm">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-on-tertiary-fixed-variant group-hover:text-secondary transition-colors">science</span>
                  <span className="font-body-md font-bold">Bio-Tech Lab B-104</span>
                </div>
                <span className="px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed rounded text-[10px] font-bold uppercase tracking-tight">Lab</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px]">groups</span>
                  <span className="font-label-md">32 Capacity</span>
                </div>
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px]">distance</span>
                  <span className="font-label-md">East Wing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResourceManager;
