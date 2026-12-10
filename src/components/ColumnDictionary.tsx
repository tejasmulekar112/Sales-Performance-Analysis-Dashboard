import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { COLUMN_DICTIONARY, type ColumnGroup } from '../data/step1Data';

const GROUPS: Array<'All' | ColumnGroup> = [
  'All',
  'Order Info',
  'Customer Info',
  'Geography',
  'Product Hierarchy',
  'Financial Metrics',
];

export function ColumnDictionary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<'All' | ColumnGroup>('All');
  const [expandedCol, setExpandedCol] = useState<string | null>('Order ID');

  const filteredColumns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COLUMN_DICTIONARY.filter((col) => {
      const matchesGroup = selectedGroup === 'All' || col.group === selectedGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        col.name.toLowerCase().includes(q) ||
        col.businessMeaning.toLowerCase().includes(q) ||
        col.cleaningWatchout.toLowerCase().includes(q) ||
        col.group.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedGroup]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            21-Column Data Dictionary
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Every column in <span className="font-mono text-slate-800">Sample - Superstore.csv</span>,
            its business meaning, target SQL/Python data type, and what to watch for during cleaning.
            Click any row to expand cleaning notes.
          </p>
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter columns or notes..."
            aria-label="Filter columns"
            className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
        {GROUPS.map((group) => {
          const isActive = selectedGroup === group;
          const count =
            group === 'All'
              ? COLUMN_DICTIONARY.length
              : COLUMN_DICTIONARY.filter((c) => c.group === group).length;

          return (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 ${
                isActive
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {group}{' '}
              <span className="font-mono tabular-nums text-slate-400 ml-1">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {filteredColumns.length === 0 ? (
          <div className="py-12 px-6 text-center">
            <p className="text-sm font-medium text-slate-900">
              No columns match "{searchQuery}"
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Clear your search filter or switch back to All groups to view all 21 columns.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedGroup('All');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <th className="py-3 pl-4 pr-2 w-10 text-right font-mono">#</th>
                  <th className="py-3 px-3">Column Name</th>
                  <th className="py-3 px-3">Group</th>
                  <th className="py-3 px-3">Raw CSV Type</th>
                  <th className="py-3 px-3">Target SQL / Python Type</th>
                  <th className="py-3 px-3">Sample Value</th>
                  <th className="py-3 pl-3 pr-4 w-10 text-right">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredColumns.map((col) => {
                  const isExpanded = expandedCol === col.name;
                  return (
                    <tr
                      key={col.name}
                      onClick={() => setExpandedCol(isExpanded ? null : col.name)}
                      className="group cursor-pointer hover:bg-slate-50/80 transition-colors"
                    >
                      <td colSpan={7} className="p-0">
                        <div className="grid grid-cols-[40px_minmax(150px,1.2fr)_minmax(130px,1fr)_minmax(120px,1fr)_minmax(150px,1.2fr)_minmax(160px,1.3fr)_40px] items-center min-h-[44px]">
                          <div className="py-2.5 pl-4 pr-2 text-right font-mono text-xs tabular-nums text-slate-400">
                            {String(col.index).padStart(2, '0')}
                          </div>
                          <div className="py-2.5 px-3 font-mono text-[13px] font-medium text-slate-900">
                            {col.name}
                          </div>
                          <div className="py-2.5 px-3 text-xs text-slate-600">
                            {col.group}
                          </div>
                          <div className="py-2.5 px-3 text-xs text-slate-600">
                            {col.rawCsvType}
                          </div>
                          <div className="py-2.5 px-3 font-mono text-xs text-slate-800">
                            {col.targetType}
                          </div>
                          <div className="py-2.5 px-3 font-mono text-xs text-slate-600 truncate">
                            {col.example}
                          </div>
                          <div className="py-2.5 pl-2 pr-4 flex justify-end text-slate-400 group-hover:text-slate-700">
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="px-12 pb-4 pt-2 bg-slate-50/70 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                            <div>
                              <span className="block font-medium text-slate-900 mb-1">
                                Business meaning
                              </span>
                              <p className="text-slate-600">{col.businessMeaning}</p>
                            </div>
                            <div>
                              <span className="block font-medium text-slate-900 mb-1">
                                Step 2 cleaning watchout
                              </span>
                              <p className="text-slate-600">{col.cleaningWatchout}</p>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
