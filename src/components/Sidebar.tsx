import { X } from 'lucide-react';
import { PROJECT_STEPS } from '../data/step1Data';

interface SidebarProps {
  selectedStepId: number;
  onSelectStep: (stepId: number) => void;
  completedChecklistCount: number;
  totalChecklistCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  selectedStepId,
  onSelectStep,
  completedChecklistCount,
  totalChecklistCount,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const progressPercent = Math.round(
    (completedChecklistCount / Math.max(totalChecklistCount, 1)) * 100
  );

  const navContent = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200">
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 shrink-0">
        <span className="font-display text-[15px] font-bold tracking-tight text-slate-900 whitespace-nowrap">
          Sales Analytics Studio
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-2 -mr-2 text-slate-500 hover:text-slate-900 rounded-md focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-5 py-4 border-b border-slate-200">
        <div className="flex items-baseline justify-between text-xs text-slate-600 mb-2">
          <span className="font-medium text-slate-900">Step 1 Checklist</span>
          <span className="font-mono tabular-nums text-slate-600">
            {completedChecklistCount} / {totalChecklistCount}
          </span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-700 transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Project steps">
        <p className="px-2 pb-2 text-xs font-medium text-slate-500">
          8-Step Portfolio Roadmap
        </p>
        <ul className="space-y-0.5">
          {PROJECT_STEPS.map((step) => {
            const isSelected = selectedStepId === step.id;
            const isActiveStep = step.status === 'active';

            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectStep(step.id);
                    onCloseMobile();
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-md transition-colors flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    isSelected
                      ? 'bg-blue-50 text-blue-900'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums pt-0.5 shrink-0 ${
                      isSelected
                        ? 'text-blue-700 font-semibold'
                        : isActiveStep
                          ? 'text-slate-900 font-medium'
                          : 'text-slate-400'
                    }`}
                  >
                    {String(step.id).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[13px] leading-snug truncate ${
                        isSelected ? 'font-semibold text-blue-900' : 'font-medium'
                      }`}
                    >
                      {step.shortTitle}
                    </span>
                    <span className="block text-[11px] text-slate-500 mt-0.5 truncate">
                      {isActiveStep ? 'Current step' : 'Up next'}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-5 py-4 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
        Confirm Step 1 in chat when ready to unlock Step 2: Python Data Cleaning.
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[264px] shrink-0 h-screen sticky top-0">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[272px] max-w-[85vw] h-full z-10">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
