import ExcelJS from '@mui/x-internal-exceljs-fork';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import saveAs from 'file-saver';
import { MAX_PREVIEW_ROWS } from './reportPreview.js';

pdfMake.addVirtualFileSystem(pdfFonts);

const XLSX_PREVIEW_HEADER_ROWS = 2;

function getGenerationDate() {
  return new Date().toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function prepareReport(tables) {
  return tables.map((table) => ({
    title: table.title,
    columns: table.columns.map((column) => ({ ...column })),
    rows: table.rows.map((row) => ({ ...row })),
  }));
}

function createXlsxWorkbook(tables) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'MirAIe PROFACTORY';

  tables.forEach((table, index) => {
    const worksheet = workbook.addWorksheet(table.title.slice(0, 31) || `Table ${index + 1}`);
    worksheet.columns = table.columns.map(({ key, width }) => ({ key, width: width || 20 }));
    worksheet.addRow([table.title]).font = { bold: true, size: 12 };
    worksheet.addRow(table.columns.map(({ header }) => header)).eachCell((cell) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2065D1' } };
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 10 };
    });
    table.rows.forEach((reportRow) => worksheet.addRow(table.columns.map(({ key }) => reportRow[key])));
    worksheet.views = [{ state: 'frozen', ySplit: 2 }];
  });

  return workbook;
}

function getCellColor(color) {
  const argb = color?.argb;
  return argb ? `#${argb.slice(-6)}` : undefined;
}

function getColumnNumber(reference) {
  return [...reference].reduce((number, character) => number * 26 + character.charCodeAt(0) - 64, 0);
}

function getWorksheetPreview(worksheet) {
  const previewRowCount = Math.min(worksheet.rowCount, XLSX_PREVIEW_HEADER_ROWS + MAX_PREVIEW_ROWS);
  const mergesByAnchor = new Map();
  const mergedCellKeys = new Set();

  worksheet.model.merges.forEach((range) => {
    const [start, end] = range.split(':');
    const startMatch = start.match(/([A-Z]+)(\d+)/);
    const endMatch = end.match(/([A-Z]+)(\d+)/);
    const firstColumn = getColumnNumber(startMatch[1]);
    const firstRow = Number(startMatch[2]);
    const lastColumn = getColumnNumber(endMatch[1]);
    const lastRow = Number(endMatch[2]);
    const merge = {
      startRow: firstRow,
      startColumn: firstColumn,
      rowSpan: lastRow - firstRow + 1,
      columnSpan: lastColumn - firstColumn + 1,
    };
    mergesByAnchor.set(`${firstRow}:${firstColumn}`, merge);

    for (let row = firstRow; row <= Math.min(lastRow, previewRowCount); row += 1) {
      for (let column = firstColumn; column <= Math.min(lastColumn, worksheet.columnCount); column += 1) {
        if (row !== firstRow || column !== firstColumn) mergedCellKeys.add(`${row}:${column}`);
      }
    }
  });

  const rows = [];
  for (let rowNumber = 1; rowNumber <= previewRowCount; rowNumber += 1) {
    const row = [];
    for (let columnNumber = 1; columnNumber <= worksheet.columnCount; columnNumber += 1) {
      const cell = worksheet.getCell(rowNumber, columnNumber);
      const cellKey = `${rowNumber}:${columnNumber}`;
      const merge = mergesByAnchor.get(cellKey);
      const isMergedCell = mergedCellKeys.has(cellKey);

      row.push({
        value: isMergedCell ? '' : cell.text,
        hidden: isMergedCell,
        rowSpan: merge?.rowSpan,
        columnSpan: merge?.columnSpan,
        style: {
          backgroundColor: cell.fill?.type === 'pattern' ? getCellColor(cell.fill.fgColor) : undefined,
          color: getCellColor(cell.font?.color),
          fontSize: cell.font?.size,
          fontWeight: cell.font?.bold ? 700 : undefined,
          fontStyle: cell.font?.italic ? 'italic' : undefined,
          textAlign: cell.alignment?.horizontal,
        },
      });
    }
    rows.push(row);
  }

  return {
    name: worksheet.name,
    rows,
    totalDataRows: Math.max(0, worksheet.rowCount - XLSX_PREVIEW_HEADER_ROWS),
    columnWidths: worksheet.columns.map(({ width }) => width || 20),
  };
}

export async function createXlsxArtifact(tables) {
  const workbook = createXlsxWorkbook(tables);
  const buffer = await workbook.xlsx.writeBuffer();
  return {
    buffer,
    sheets: workbook.worksheets.map(getWorksheetPreview),
  };
}

export async function createXlsxBuffer(tables) {
  return createXlsxWorkbook(tables).xlsx.writeBuffer();
}

export function downloadXlsxBuffer(buffer) {
  saveAs(new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  }), 'Production_Summary_Report.xlsx');
}

export async function downloadXlsx(tables) {
  const buffer = await createXlsxBuffer(tables);
  downloadXlsxBuffer(buffer);
}

export async function createPdfBlob(tables, reportTitle, maxRows = Number.POSITIVE_INFINITY) {
  const content = [{ text: reportTitle, style: 'title' },
    { text: `Report generation date: ${getGenerationDate()}`, style: 'date' }];
  tables.forEach((table) => {
    content.push({ text: table.title, style: 'sectionTitle' });
    const body = [table.columns.map(({ header }) => ({ text: header, style: 'tableHeader' }))];
    const rowCount = Math.min(table.rows.length, Math.max(0, Math.floor(maxRows)));
    for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
      const row = table.rows[rowIndex];
      body.push(table.columns.map(({ key }) => String(row[key] ?? '')));
    }
    content.push({
      table: {
        headerRows: 1,
        widths: table.columns.map(() => '*'),
        body,
      },
      layout: 'lightHorizontalLines',
    });
  });
  return pdfMake.createPdf({
    pageOrientation: 'landscape',
    content,
    styles: {
      title: { fontSize: 17, bold: true, color: '#111827', margin: [0, 0, 0, 5] },
      date: { fontSize: 9, color: '#64748B', margin: [0, 0, 0, 16] },
      sectionTitle: { fontSize: 12, bold: true, margin: [0, 8, 0, 6] },
      tableHeader: { bold: true, color: '#FFFFFF', fillColor: '#2065D1', fontSize: 9 },
    },
    defaultStyle: { fontSize: 9 },
  }).getBlob();
}

export async function downloadPdf(tables, reportTitle) {
  const blob = await createPdfBlob(tables, reportTitle);
  downloadPdfBlob(blob);
}

export function downloadPdfBlob(blob) {
  saveAs(blob, 'Production_Summary_Report.pdf');
}
