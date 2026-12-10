import { ArrowRight, ExternalLink, Menu, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ColumnDictionary } from './components/ColumnDictionary';
import { CsvInspectorPanel } from './components/CsvInspectorPanel';
import { SetupWorkbench } from './components/SetupWorkbench';
import { Sidebar } from './components/Sidebar';
import {
  COLUMN_DICTIONARY,
  DATASET_SOURCE,
  PROJECT_STEPS,
  SETUP_CHECKLIST,
} from './data/step1Data';
import type { CsvInspectionResult } from './utils/csvInspector';

type Step1Tab = 'overview' | 'dictionary' | 'inspector' | 'setup';

const STORAGE_KEY = 'sales_analytics_step1_checklist_v1';

const STEP1_TABS: Array<{ id: Step1Tab; label: string }> = [
  { id: 'overview', label: 'Overview & Source' },
  { id: 'dictionary', label: '21-Column Dictionary' },
  { id: 'inspector', label: 'Live CSV Inspector' },
  { id: 'setup', label: 'Folder & Excel Setup' },
];

const ENTITY_GROUPS = [
  {
    name: 'Orders & Shipping',
    columns: ['Row ID', 'Order ID', 'Order Date', 'Ship Date', 'Ship Mode'],
    role: 'Tracks when an order was placed, how fast it shipped, and links multiple line items into one order.',
  },
  {
    name: 'Customers & Segments',
    columns: ['Customer ID', 'Customer Name', 'Segment'],
    role: 'Identifies repeat buyers and splits revenue across Consumer, Corporate, and Home Office segments.',
  },
  {
    name: 'Geography',
    columns: ['Country', 'City', 'State', 'Postal Code', 'Region'],
    role: 'Powers US regional comparisons, state profitability maps, and territory-level Power BI slicers.',
  },
  {
    name: 'Product Hierarchy',
    columns: ['Product ID', 'Category', 'Sub-Category', 'Product Name'],
    role: 'Enables drill-down from 3 top-level categories to 17 sub-categories and individual SKUs.',
  },
  {
    name: 'Financial Metrics',
    columns: ['Sales', 'Quantity', 'Discount', 'Profit'],
    role: 'Core numeric measures used to compute Revenue, Total Profit, Profit Margin %, and Discount impact.',
  },
];

export default function App() {
  const [selectedStepId, setSelectedStepId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<Step1Tab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [inspection, setInspection] = useState<CsvInspectionResult | null>(null);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota or restricted iframe errors
    }
  }, [checkedIds]);

  const toggleChecklistItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = SETUP_CHECKLIST.filter((item) => checkedIds[item.id]).length;
  const selectedStep =
    PROJECT_STEPS.find((step) => step.id === selectedStepId) ?? PROJECT_STEPS[0];

  const openInspector = () => {
    setSelectedStepId(1);
    setActiveTab('inspector');
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar
        selectedStepId={selectedStepId}
        onSelectStep={setSelectedStepId}
        completedChecklistCount={completedCount}
        totalChecklistCount={SETUP_CHECKLIST.length}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open project steps menu"
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-md focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-500 hidden sm:inline whitespace-nowrap">
                Sales Performance Analysis
              </span>
              <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-slate-900 truncate">
                Step {selectedStep.id}: {selectedStep.shortTitle}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={openInspector}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Upload className="w-3.5 h-3.5" />
            {inspection ? 'View CSV Report' : 'Inspect Local CSV'}
          </button>
        </header>

        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8">
          {selectedStepId === 1 ? (
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>Step 01 of 08</span>
                  <span aria-hidden="true">·</span>
                  <span>Kaggle</span>
                  <span aria-hidden="true">·</span>
                  <span>Microsoft Excel</span>
                  <span aria-hidden="true">·</span>
                  <span>Workspace Setup</span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                      Dataset Selection & Project Setup
                    </h1>
                    <p className="text-[15px] text-slate-600 mt-2 max-w-2xl leading-relaxed">
                      Every reliable analytics project starts by understanding the raw table before
                      writing a single query or chart. Download the real retail dataset, study its
                      21 columns, and prepare your local workspace.
                    </p>
                  </div>

                  <a
                    href={DATASET_SOURCE.kaggleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
                  >
                    Open Kaggle Dataset
                    <ExternalLink className="w-4 h-4 text-slate-500" />
                  </a>
                </div>

                <div
                  role="tablist"
                  aria-label="Step 1 workspace views"
                  className="flex items-center gap-1 border-b border-slate-200 pt-2 overflow-x-auto"
                >
                  {STEP1_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 ${
                          isActive
                            ? 'border-blue-700 text-blue-800'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                        {tab.id === 'inspector' && inspection ? (
                          <span className="ml-2 font-mono text-xs tabular-nums text-emerald-700">
                            ({inspection.rowCount.toLocaleString()})
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeTab === 'overview' && (
                <div className="space-y-8">
                  <div className="bg-white border border-slate-200 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="p-5">
                      <p className="text-xs text-slate-500">Selected Dataset</p>
                      <p className="text-base font-semibold text-slate-900 mt-1">
                        Sample Superstore
                      </p>
                      <p className="text-xs font-mono text-slate-500 mt-1">
                        {DATASET_SOURCE.fileName}
                      </p>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-slate-500">Expected Dimensions</p>
                      <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                        {DATASET_SOURCE.expectedRows.toLocaleString()} × {DATASET_SOURCE.expectedColumns}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Rows × columns in flat CSV
                      </p>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-slate-500">Table Grain</p>
                      <p className="text-base font-semibold text-slate-900 mt-1">
                        Order Line Item
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        1 order can span multiple rows
                      </p>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-slate-500">File Encoding</p>
                      <p className="text-base font-semibold font-mono text-slate-900 mt-1">
                        Latin-1
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Use encoding=&apos;latin1&apos; in Pandas
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                          Why Sample Superstore Is the Industry Benchmark for Portfolios
                        </h2>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          Hiring managers immediately recognize whether a portfolio dataset supports
                          real business questions. This dataset is ideal because it includes every
                          dimension required by your objective without requiring synthetic columns:
                        </p>
                        <ul className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                          <li>
                            <span className="font-semibold text-slate-900">True profitability data:</span>{' '}
                            Includes both <span className="font-mono text-xs">Sales</span> and{' '}
                            <span className="font-mono text-xs">Profit</span> (including real negative
                            profit orders), allowing genuine Profit Margin and discount-erosion
                            analysis.
                          </li>
                          <li>
                            <span className="font-semibold text-slate-900">Multi-year time series:</span>{' '}
                            Contains both <span className="font-mono text-xs">Order Date</span> and{' '}
                            <span className="font-mono text-xs">Ship Date</span> for monthly
                            seasonality, YoY growth, and fulfillment speed analysis.
                          </li>
                          <li>
                            <span className="font-semibold text-slate-900">Rich hierarchies for SQL & Power BI:</span>{' '}
                            Cleanly normalizes into Customers, Products, Geography, and Order Line
                            Items in Step 4 (SQL) and a Star Schema in Step 5 (Power BI).
                          </li>
                        </ul>
                      </div>

                      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs text-slate-500">
                          No metrics or insights are invented in Step 1 — all KPIs will be computed
                          from your actual file in Steps 2–5.
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveTab('dictionary')}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
                        >
                          Explore all {COLUMN_DICTIONARY.length} columns
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                          Understanding Table Grain
                        </h2>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          Before counting orders, notice how one checkout (<span className="font-mono text-xs text-slate-800">Order ID</span>) splits into multiple rows when a customer buys more than one product:
                        </p>

                        <div className="mt-4 border border-slate-200 rounded-md overflow-hidden">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                                <th className="py-2 px-3 font-mono">Row</th>
                                <th className="py-2 px-3 font-mono">Order ID</th>
                                <th className="py-2 px-3">Sub-Category</th>
                                <th className="py-2 px-3 text-right">Sales</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 font-mono tabular-nums text-slate-700">
                              <tr>
                                <td className="py-2 px-3 text-slate-400">1</td>
                                <td className="py-2 px-3 text-blue-800 font-medium">CA-2016-152156</td>
                                <td className="py-2 px-3 font-sans">Bookcases</td>
                                <td className="py-2 px-3 text-right">261.96</td>
                              </tr>
                              <tr>
                                <td className="py-2 px-3 text-slate-400">2</td>
                                <td className="py-2 px-3 text-blue-800 font-medium">CA-2016-152156</td>
                                <td className="py-2 px-3 font-sans">Chairs</td>
                                <td className="py-2 px-3 text-right">731.94</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 mt-4 pt-4 border-t border-slate-200 leading-relaxed">
                        <span className="font-semibold text-slate-900">Key rule:</span> Those 2 rows
                        equal <span className="font-mono text-slate-900">1 Order</span>, not 2. Always
                        count orders with <span className="font-mono text-slate-900">nunique()</span>{' '}
                        in Python, <span className="font-mono text-slate-900">COUNT(DISTINCT)</span>{' '}
                        in SQL, and <span className="font-mono text-slate-900">DISTINCTCOUNT</span>{' '}
                        in DAX.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-semibold text-slate-900">
                          Dataset Structure: How 21 Flat Columns Map to 5 Business Entities
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          This logical grouping prepares you directly for SQL normalization (Step 4)
                          and Power BI Star Schema modeling (Step 5).
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('setup')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                      >
                        Go to Folder & Excel Setup
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="divide-y divide-slate-200">
                      {ENTITY_GROUPS.map((group) => (
                        <div
                          key={group.name}
                          className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
                        >
                          <div className="md:col-span-3">
                            <p className="text-sm font-semibold text-slate-900">
                              {group.name}
                            </p>
                            <p className="text-xs font-mono tabular-nums text-slate-400 mt-0.5">
                              {group.columns.length} columns
                            </p>
                          </div>
                          <div className="md:col-span-4 font-mono text-xs text-slate-800 leading-relaxed">
                            {group.columns.join(' · ')}
                          </div>
                          <div className="md:col-span-5 text-xs text-slate-600 leading-relaxed">
                            {group.role}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'dictionary' && <ColumnDictionary />}

              {activeTab === 'inspector' && (
                <CsvInspectorPanel
                  inspection={inspection}
                  onInspectionChange={setInspection}
                />
              )}

              {activeTab === 'setup' && (
                <SetupWorkbench
                  checkedIds={checkedIds}
                  onToggleCheck={toggleChecklistItem}
                />
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg p-8 max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <span>Step {String(selectedStep.id).padStart(2, '0')} of 08</span>
                <span aria-hidden="true">·</span>
                <span>{selectedStep.tools}</span>
                <span aria-hidden="true">·</span>
                <span>Queued</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                {selectedStep.title}
              </h1>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {selectedStep.summary}
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <h2 className="text-xs font-semibold text-slate-900 mb-3">
                  Planned deliverables for this step
                </h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  {selectedStep.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-baseline gap-2.5">
                      <span className="text-slate-400 font-mono text-xs">—</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  We complete one step at a time and never invent results ahead of analysis.
                  Confirm Step 1 in chat when you are ready to proceed.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedStepId(1)}
                  className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
                >
                  Back to Step 1
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
