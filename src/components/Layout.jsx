import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="bg-surface font-body-md text-on-surface overflow-hidden">
      <aside className="fixed h-full w-64 left-0 top-0 bg-surface-container-highest dark:bg-primary-container border-r border-outline-variant dark:border-on-surface-variant flex flex-col py-md z-50">
        <div className="px-md mb-xl">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary" style={{fontVariationSettings: "'FILL' 1"}}>hub</span>
            </div>
            <div>
              <h1 className="font-headline-sm text-headline-sm font-bold text-on-surface dark:text-on-primary-fixed leading-none">Nexus Scheduler</h1>
              <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-xs">Admin Console</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-sm">
          <Link to="/" className="flex items-center gap-md px-md py-sm hover:bg-surface-container-high dark:hover:bg-on-tertiary-fixed-variant transition-colors group text-on-surface-variant dark:text-surface-variant">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md">Dashboard</span>
          </Link>
          <Link to="/resource-manager" className="flex items-center gap-md px-md py-sm transition-colors text-on-secondary-fixed-variant font-bold border-r-4 border-secondary bg-surface-container-high">
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>inventory_2</span>
            <span className="font-label-md text-label-md">Resource Manager</span>
          </Link>
          <Link to="/workspace" className="flex items-center gap-md px-md py-sm hover:bg-surface-container-high dark:hover:bg-on-tertiary-fixed-variant transition-colors group text-on-surface-variant dark:text-surface-variant">
            <span className="material-symbols-outlined">hub</span>
            <span className="font-label-md text-label-md">Workspace</span>
          </Link>
          <Link to="/conflict-center" className="flex items-center gap-md px-md py-sm hover:bg-surface-container-high dark:hover:bg-on-tertiary-fixed-variant transition-colors group text-on-surface-variant dark:text-surface-variant">
            <span className="material-symbols-outlined">report_problem</span>
            <span className={ `font-label-md text-label-md` }>Conflict Center</span>
          </Link>
        </nav>
        <div className="mt-auto px-sm border-t border-outline-variant pt-md">
          <a className="flex items-center gap-md px-md py-sm hover:bg-surface-container-high dark:hover:bg-on-tertiary-fixed-variant transition-colors text-on-surface-variant dark:text-surface-variant" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-label-md text-label-md">Settings</span>
          </a>
          <a className="flex items-center gap-md px-md py-sm hover:bg-surface-container-high dark:hover:bg-on-tertiary-fixed-variant transition-colors text-on-surface-variant dark:text-surface-variant" href="#">
            <span className="material-symbols-outlined">help_outline</span>
            <span className="font-label-md text-label-md">Support</span>
          </a>
        </div>
      </aside>
      <div className="ml-64 flex flex-col h-screen">
        <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 bg-surface-bright dark:bg-inverse-surface border-b border-outline-variant dark:border-outline flex items-center justify-between px-lg z-40">
          <div className="flex items-center gap-lg flex-1">
            <div className="relative w-96">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
              <input className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-2 pl-10 pr-4 text-body-md focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all" placeholder="Search resources, instructors, or rooms..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-md">
            <div className="flex items-center gap-sm px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span className="font-label-md text-label-md">System Online</span>
            </div>
            <div className="h-8 w-[1px] bg-outline-variant mx-2"></div>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-secondary transition-colors cursor-pointer p-2">notifications</button>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-secondary transition-colors cursor-pointer p-2">lan</button>
            <div className="flex items-center gap-sm ml-2 group cursor-pointer">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant">
                <img alt="Administrator Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKg-zHKuMwnGb_Hp-Y8G3YZN-v0uaJ_Yk4W2bFvQM6sBBy1NR8ZFffBisWWkgq-39JKK_Rvc0tdF27Gvi4W9WV3f864WF1GcASlifCQbNdxGTxhH0RheSrBK_3BZ8C9eF8TOk4VD6v158C5PjxejlFtnZwVdcAGhnBYqpMEoer9FJ7A2ZsPr_Cvj4_3bPTtswgM1X3kxbprqg6RbHssrlcsSNVSjedfB7bqtpfRYArkFuyJ-7xGjMjx_7RyaNHRnaSOVYGn7CtP_Q" />
              </div>
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors">expand_more</span>
            </div>
          </div>
        </header>
        <main className="flex-1 mt-16 p-lg overflow-y-auto bg-surface-bright dot-grid custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
