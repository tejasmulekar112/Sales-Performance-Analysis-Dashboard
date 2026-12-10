import { COLUMN_DICTIONARY } from '../data/step1Data';

export interface ColumnProfile {
  name: string;
  inferredType: 'Integer' | 'Decimal' | 'Date-like' | 'Text' | 'Empty';
  missingCount: number;
  uniqueCount: number;
  sampleValues: string[];
  matchesExpected: boolean;
}

export interface CsvInspectionResult {
  fileName: string;
  fileSizeBytes: number;
  rowCount: number;
  columnCount: number;
  duplicateRowCount: number;
  headers: string[];
  matchedExpectedColumns: number;
  missingExpectedColumns: string[];
  extraColumns: string[];
  columnProfiles: ColumnProfile[];
  previewRows: string[][];
}

function parseCsvText(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentCell.trim());
        currentCell = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(currentCell.trim());
        if (currentRow.some((cell) => cell.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentCell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(currentCell.trim());
        if (currentRow.some((cell) => cell.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentCell = '';
      } else {
        currentCell += ch;
      }
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  return rows;
}

function inferColumnType(values: string[]): ColumnProfile['inferredType'] {
  if (values.length === 0) return 'Empty';

  const sample = values.slice(0, 500);
  const intRegex = /^-?\d+$/;
  const decimalRegex = /^-?\d+(\.\d+)?$/;
  const dateRegex = /^(\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}[/-]\d{1,2}[/-]\d{1,2})$/;

  if (sample.every((v) => intRegex.test(v))) return 'Integer';
  if (sample.every((v) => decimalRegex.test(v))) return 'Decimal';
  if (sample.every((v) => dateRegex.test(v))) return 'Date-like';
  return 'Text';
}

export async function inspectCsvFile(file: File): Promise<CsvInspectionResult> {
  const buffer = await file.arrayBuffer();
  // Try UTF-8 first; fall back to windows-1252 (Latin-1) which Sample - Superstore.csv uses
  let text: string;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    text = new TextDecoder('windows-1252').decode(buffer);
  }

  const parsed = parseCsvText(text);
  if (parsed.length < 2) {
    throw new Error('The CSV file must contain a header row and at least one data row.');
  }

  const headers = parsed[0];
  const dataRows = parsed.slice(1);
  const expectedNames = COLUMN_DICTIONARY.map((c) => c.name);
  const expectedSet = new Set(expectedNames.map((n) => n.toLowerCase()));

  const seenRows = new Set<string>();
  let duplicateRowCount = 0;
  for (const row of dataRows) {
    const key = row.join('\u001F');
    if (seenRows.has(key)) {
      duplicateRowCount++;
    } else {
      seenRows.add(key);
    }
  }

  const columnProfiles: ColumnProfile[] = headers.map((header, colIdx) => {
    let missingCount = 0;
    const nonEmpty: string[] = [];
    const uniqueSet = new Set<string>();

    for (const row of dataRows) {
      const val = row[colIdx] ?? '';
      if (val === '' || val.toLowerCase() === 'null' || val.toLowerCase() === 'na') {
        missingCount++;
      } else {
        nonEmpty.push(val);
        uniqueSet.add(val);
      }
    }

    const sampleValues: string[] = [];
    for (const v of uniqueSet) {
      sampleValues.push(v);
      if (sampleValues.length >= 3) break;
    }

    return {
      name: header || `Column ${colIdx + 1}`,
      inferredType: inferColumnType(nonEmpty),
      missingCount,
      uniqueCount: uniqueSet.size,
      sampleValues,
      matchesExpected: expectedSet.has(header.toLowerCase()),
    };
  });

  const lowerHeaders = new Set(headers.map((h) => h.toLowerCase()));
  const missingExpectedColumns = expectedNames.filter(
    (expected) => !lowerHeaders.has(expected.toLowerCase())
  );
  const extraColumns = headers.filter((h) => !expectedSet.has(h.toLowerCase()));

  return {
    fileName: file.name,
    fileSizeBytes: file.size,
    rowCount: dataRows.length,
    columnCount: headers.length,
    duplicateRowCount,
    headers,
    matchedExpectedColumns: expectedNames.length - missingExpectedColumns.length,
    missingExpectedColumns,
    extraColumns,
    columnProfiles,
    previewRows: dataRows.slice(0, 12),
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
