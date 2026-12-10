import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import {
  FOLDER_TREE,
  REQUIREMENTS_TXT,
  SETUP_CHECKLIST,
  SETUP_COMMANDS,
} from '../data/step1Data';

interface SetupWorkbenchProps {
  checkedIds: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
}

export function SetupWorkbench({
  checkedIds,
  onToggleCheck,
}: SetupWorkbenchProps) {
  const [osTab, setOsTab] = useState<'windows' | 'macLinux'>('windows');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard blocked in restricted context; ignore silently
    }
  };

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Project Workspace & Excel First Look
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Set up a clean, recruiter-ready folder layout on your computer and complete a quick
          5-minute visual inspection in Microsoft Excel before writing Python code in Step 2.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
            <span className="text-sm font-semibold text-slate-900">
              Recommended Folder Structure
            </span>
            <button
              type="button"
              onClick={() => void copyText('tree', FOLDER_TREE)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
            >
              {copiedKey === 'tree' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy tree</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-5 text-xs font-mono leading-relaxed text-slate-800 bg-slate-50/70 overflow-x-auto">
            {FOLDER_TREE}
          </pre>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-slate-200">
              <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
                <button
                  type="button"
                  onClick={() => setOsTab('windows')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    osTab === 'windows'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Windows (PowerShell)
                </button>
                <button
                  type="button"
                  onClick={() => setOsTab('macLinux')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    osTab === 'macLinux'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  macOS / Linux
                </button>
              </div>

              <button
                type="button"
                onClick={() => void copyText('cmd', SETUP_COMMANDS[osTab])}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
              >
                {copiedKey === 'cmd' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy commands</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-5 text-xs font-mono leading-relaxed text-slate-800 bg-slate-50/70 overflow-x-auto">
              {SETUP_COMMANDS[osTab]}
            </pre>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200">
              <span className="text-sm font-semibold text-slate-900 font-mono">
                requirements.txt
              </span>
              <button
                type="button"
                onClick={() => void copyText('req', REQUIREMENTS_TXT)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
              >
                {copiedKey === 'req' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy file</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono leading-relaxed text-slate-800 bg-slate-50/70 overflow-x-auto">
              {REQUIREMENTS_TXT}
            </pre>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Step 1 Execution & Excel Exploration Checklist
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Progress saves automatically in your browser.
            </p>
          </div>
        </div>

        <ul className="divide-y divide-slate-200">
          {SETUP_CHECKLIST.map((item) => {
            const checked = Boolean(checkedIds[item.id]);
            return (
              <li key={item.id} className="p-5 hover:bg-slate-50/60 transition-colors">
                <label className="flex items-start gap-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleCheck(item.id)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-0.5">
                      <span>{item.phase}</span>
                      <span aria-hidden="true">·</span>
                      <span>{checked ? 'Completed' : 'Pending'}</span>
                    </div>
                    <p
                      className={`text-sm font-semibold ${
                        checked ? 'line-through text-slate-400' : 'text-slate-900'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {item.instruction}
                    </p>
                    <p className="text-xs text-slate-500 mt-1.5">
                      Why it matters: {item.whyItMatters}
                    </p>
                  </div>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
