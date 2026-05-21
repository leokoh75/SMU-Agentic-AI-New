import React from 'react';

function ConflictCenter() {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-12 gap-lg">
      <div className="col-span-12 flex items-center justify-between bg-surface-container-lowest p-md border border-outline-variant rounded-sm">
        <div>
          <h2 className="font-headline-md text-headline-md text-primary">Conflict Center</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Manual intervention required for 12 detected system bottlenecks.</p>
        </div>
        <div className="flex gap-md">
          <div className="flex flex-col items-end">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Final Validation Pass</span>
            <div className="flex items-center gap-sm mt-xs">
              <span className="font-label-md text-label-md font-bold text-error">PENDING RESOLUTION</span>
              <span className="material-symbols-outlined text-error" style={{fontVariationSettings: "'FILL' 1"}}>error</span>
            </div>
          </div>
          <button className="bg-primary text-on-primary px-lg py-sm font-label-md text-label-md rounded-sm hover:opacity-90 transition-opacity">RE-RUN VALIDATION</button>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-8 space-y-lg">
        <section className="bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden">
          <div className="bg-surface-container px-md py-sm border-b border-outline-variant flex justify-between items-center">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-secondary">meeting_room</span>
              <h3 className="font-headline-sm text-[16px] font-bold">Handle Room Overbooking</h3>
            </div>
            <span className="bg-error-container text-on-error-container px-sm py-xs font-label-sm text-label-sm rounded-sm">4 CRITICAL OVERLAPS</span>
          </div>
          <div className="divide-y divide-outline-variant">
            {/* ... conflict items ... */}
          </div>
        </section>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden">
          <div className="bg-surface-container px-md py-sm border-b border-outline-variant flex justify-between items-center">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-secondary">person_search</span>
              <h3 className="font-headline-sm text-[16px] font-bold">Resolve Student Conflicts</h3>
            </div>
            <span className="bg-secondary-container text-on-secondary-container px-sm py-xs font-label-sm text-label-sm rounded-sm">8 WARNINGS</span>
          </div>
          <div className="p-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant border-b border-outline-variant font-label-md text-label-md">
                  <th className="pb-sm font-bold">STUDENT ID</th>
                  <th className="pb-sm font-bold">CONFLICT TYPE</th>
                  <th className="pb-sm font-bold">COURSES INVOLVED</th>
                  <th className="pb-sm font-bold text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body-sm text-body-sm">
                {/* ... table rows ... */}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <div className="col-span-12 lg:col-span-4 space-y-lg">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-sm p-md h-full flex flex-col">
          <h4 className="font-label-md text-label-md text-on-surface-variant uppercase mb-md">Process Lifecycle State</h4>
          <div className="flex-1 flex flex-col items-center gap-0 overflow-y-auto max-h-[600px] py-md">
            {/* ... mini flow segment ... */}
          </div>
          <div className="mt-auto pt-md border-t border-outline-variant">
            <div className="flex items-center gap-sm p-sm bg-surface-container-low rounded-sm">
              <span className="material-symbols-outlined text-on-surface-variant" style={{fontVariationSettings: "'FILL' 1"}}>info</span>
              <p className="font-body-sm text-body-sm italic">Manual overrides will be logged in the system audit trail with administrator timestamp.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConflictCenter;
