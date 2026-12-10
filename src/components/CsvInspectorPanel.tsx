import { AlertCircle, CheckCircle2, FileSpreadsheet, Trash2, Upload } from 'lucide-react';
import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  formatBytes,
  inspectCsvFile,
  type CsvInspectionResult,
} from '../utils/csvInspector';

interface CsvInspectorPanelProps {
  inspection: CsvInspectionResult | null;
  onInspectionChange: (result: CsvInspectionResult | null) => void;
}

export function CsvInspectorPanel({
  inspection,
  onInspectionChange,
}: CsvInspectorPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'profile' | 'preview'>('profile');

  const processFile = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setErrorMsg('Please select a .csv file (for example, Sample - Superstore.csv).');
      return;
    }

    setErrorMsg(null);
    setIsLoading(true);
    try {
      const result = await inspectCsvFile(file);
      onInspectionChange(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to parse this CSV file.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void processFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processFile(file);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Live CSV Inspector
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Upload your downloaded <span className="font-mono text-slate-800">Sample - Superstore.csv</span>{' '}
            to verify its exact row count, columns, missing values, and duplicate records directly in
            your browser. Nothing leaves your computer.
          </p>
        </div>

        {inspection && (
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Replace CSV
            </button>
            <button
              type="button"
              onClick={() => {
                onInspectionChange(null);
                setErrorMsg(null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-red-700 bg-white border border-slate-200 hover:border-red-200 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,text/csv"
        onChange={handleFileChange}
        className="hidden"
      />

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Could not read CSV file</p>
            <p className="text-xs text-red-700 mt-0.5">{errorMsg}</p>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="h-4 w-48 bg-slate-200 rounded animate-pulse" />
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-9 w-full bg-slate-100 rounded animate-pulse" />
            ))}
          </div>
        </div>
      ) : !inspection ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`bg-white border border-dashed rounded-lg px-8 py-14 text-center transition-colors ${
            isDragging ? 'border-blue-700 bg-blue-50/40' : 'border-slate-300'
          }`}
        >
          <div className="mx-auto w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 mb-4">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Drop your downloaded CSV file here
          </h3>
          <p className="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
            Automatically handles UTF-8 and Windows-1252 (Latin-1) encoding, validates all 21
            Superstore columns, and computes real row and missing-value counts.
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
          >
            <Upload className="w-4 h-4" />
            Select CSV file
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg divide-y md:divide-y-0 md:divide-x divide-slate-200 grid grid-cols-2 md:grid-cols-4">
            <div className="p-5">
              <p className="text-xs text-slate-500">File & size</p>
              <p className="text-sm font-semibold text-slate-900 mt-1 truncate" title={inspection.fileName}>
                {inspection.fileName}
              </p>
              <p className="text-xs font-mono tabular-nums text-slate-500 mt-0.5">
                {formatBytes(inspection.fileSizeBytes)}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500">Total rows parsed</p>
              <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {inspection.rowCount.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Exact duplicates:{' '}
                <span className="font-mono tabular-nums text-slate-800">
                  {inspection.duplicateRowCount.toLocaleString()}
                </span>
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500">Columns detected</p>
              <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {inspection.columnCount}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Superstore match:{' '}
                <span className="font-mono tabular-nums text-slate-800">
                  {inspection.matchedExpectedColumns}/21
                </span>
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500">Schema status</p>
              <div className="mt-1.5 flex items-center gap-1.5 text-sm font-medium">
                {inspection.missingExpectedColumns.length === 0 ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="text-emerald-800">All 21 matched</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                    <span className="text-amber-800">
                      {inspection.missingExpectedColumns.length} missing
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Ready for Step 2 cleaning
              </p>
            </div>
          </div>

          {inspection.missingExpectedColumns.length > 0 && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed">
              <span className="font-semibold">Schema notice:</span> These standard Superstore columns
              were not found in your file:{' '}
              <span className="font-mono">{inspection.missingExpectedColumns.join(', ')}</span>.
              If you downloaded a variant dataset, we can easily adjust our Step 2 column mapping.
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('profile')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'profile'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Column Profile ({inspection.columnCount})
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'preview'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                First {inspection.previewRows.length} Rows
              </button>
            </div>
          </div>

          {viewMode === 'profile' ? (
            <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                    <th className="py-3 px-4">Column</th>
                    <th className="py-3 px-3">Inferred Type</th>
                    <th className="py-3 px-3 text-right">Missing Cells</th>
                    <th className="py-3 px-3 text-right">Unique Values</th>
                    <th className="py-3 px-4">Sample Values</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {inspection.columnProfiles.map((col) => (
                    <tr key={col.name} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-mono font-medium text-slate-900 whitespace-nowrap">
                        {col.name}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">
                        {col.inferredType}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                          col.missingCount > 0
                            ? 'text-amber-700 font-semibold'
                            : 'text-slate-600'
                        }`}
                      >
                        {col.missingCount.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                        {col.uniqueCount.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-slate-500 max-w-md truncate">
                        {col.sampleValues.join(' · ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                    {inspection.headers.map((header) => (
                      <th
                        key={header}
                        className="py-3 px-3 font-mono whitespace-nowrap"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {inspection.previewRows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="hover:bg-slate-50">
                      {inspection.headers.map((header, colIndex) => (
                        <td
                          key={`${rowIndex}-${header}`}
                          className="py-2.5 px-3 text-slate-700 font-mono whitespace-nowrap max-w-[220px] truncate"
                          title={row[colIndex] ?? ''}
                        >
                          {row[colIndex] ?? ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
