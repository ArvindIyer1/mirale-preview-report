import ExcelJS from '@mui/x-internal-exceljs-fork';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import saveAs from 'file-saver';

pdfMake.addVirtualFileSystem(pdfFonts);

export const REPORT_TITLE = 'Production Summary Report';

export const productionTables = [
  {
    title: 'Production Summary',
    columns: [
      { header: 'Production Line', key: 'line', width: 18 },
      { header: 'Product', key: 'product', width: 26 },
      { header: 'Planned Quantity', key: 'planned', width: 20 },
      { header: 'Actual Quantity', key: 'actual', width: 20 },
      { header: 'Efficiency (%)', key: 'efficiency', width: 17 },
      { header: 'Status', key: 'status', width: 18 },
    ],
    rows: [],
  },
  {
    title: 'Shift Summary',
    columns: [
      { header: 'Shift', key: 'shift' },
      { header: 'Supervisor', key: 'supervisor' },
      { header: 'Completed Units', key: 'completed' },
    ],
    rows: [
      { shift: 'Morning', supervisor: 'A. Kumar', completed: 2480 },
      { shift: 'Evening', supervisor: 'R. Sharma', completed: 2314 },
    ],
  },
];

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

export async function createXlsxBuffer(tables) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'MirAIe PROFACTORY';
  workbook.created = new Date();

  tables.forEach((table, index) => {
    const worksheet = workbook.addWorksheet(table.title.slice(0, 31) || `Table ${index + 1}`);
    worksheet.columns = table.columns.map(({ key, width }) => ({ key, width: width || 20 }));
    worksheet.addRow([REPORT_TITLE]);
    worksheet.mergeCells(1, 1, 1, table.columns.length);
    worksheet.getCell(1, 1).font = { bold: true, size: 16, color: { argb: 'FF111827' } };
    worksheet.addRow([`Report generation date: ${getGenerationDate()}`]);
    worksheet.mergeCells(2, 1, 2, table.columns.length);
    worksheet.addRow([]);
    worksheet.addRow([table.title]).font = { bold: true, size: 12 };
    worksheet.addRow(table.columns.map(({ header }) => header)).eachCell((cell) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2065D1' } };
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 10 };
    });
    table.rows.forEach((reportRow) => worksheet.addRow(table.columns.map(({ key }) => reportRow[key])));
    worksheet.views = [{ state: 'frozen', ySplit: 5 }];
  });

  return workbook.xlsx.writeBuffer();
}

export async function downloadXlsx(tables) {
  const buffer = await createXlsxBuffer(tables);
  saveAs(new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  }), 'Production_Summary_Report.xlsx');
}

export async function createPdfBlob(tables) {
  const content = [{ text: REPORT_TITLE, style: 'title' },
    { text: `Report generation date: ${getGenerationDate()}`, style: 'date' }];
  tables.forEach((table) => {
    content.push({ text: table.title, style: 'sectionTitle' });
    content.push({
      table: {
        headerRows: 1,
        widths: table.columns.map(() => '*'),
        body: [
          table.columns.map(({ header }) => ({ text: header, style: 'tableHeader' })),
          ...table.rows.map((row) => table.columns.map(({ key }) => String(row[key] ?? ''))),
        ],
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

export async function downloadPdf(tables) {
  const blob = await createPdfBlob(tables);
  downloadPdfBlob(blob);
}

export function downloadPdfBlob(blob) {
  saveAs(blob, 'Production_Summary_Report.pdf');
}
