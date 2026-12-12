import ExcelJS from '@mui/x-internal-exceljs-fork';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import saveAs from 'file-saver';

pdfMake.addVirtualFileSystem(pdfFonts);

export const REPORT_TITLE = 'Production Summary Report';

export const REPORT_COLUMNS = [
  { header: 'Production Line', key: 'line', width: 18 },
  { header: 'Product', key: 'product', width: 26 },
  { header: 'Planned Quantity', key: 'planned', width: 20 },
  { header: 'Actual Quantity', key: 'actual', width: 20 },
  { header: 'Efficiency (%)', key: 'efficiency', width: 17 },
  { header: 'Status', key: 'status', width: 18 },
];

function getGenerationDate() {
  return new Date().toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function createXlsxBuffer(rows) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'MirAIe PROFACTORY';
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet('Production Summary', {
    views: [{ state: 'frozen', ySplit: 4 }],
  });
  worksheet.columns = REPORT_COLUMNS.map(({ key, width }) => ({ key, width }));

  worksheet.mergeCells(1, 1, 1, REPORT_COLUMNS.length);
  worksheet.getCell(1, 1).value = REPORT_TITLE;
  worksheet.getCell(1, 1).font = { bold: true, size: 16, color: { argb: 'FF111827' } };
  worksheet.getCell(1, 1).alignment = { vertical: 'middle' };
  worksheet.getRow(1).height = 28;

  worksheet.mergeCells(2, 1, 2, REPORT_COLUMNS.length);
  worksheet.getCell(2, 1).value = `Report generation date: ${getGenerationDate()}`;
  worksheet.getCell(2, 1).font = { italic: true, size: 10, color: { argb: 'FF64748B' } };
  worksheet.addRow([]);

  const headerRow = worksheet.addRow(REPORT_COLUMNS.map(({ header }) => header));
  headerRow.height = 24;
  headerRow.eachCell((cell) => {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2065D1' } };
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 10 };
    cell.alignment = { vertical: 'middle', wrapText: true };
    cell.border = { bottom: { style: 'thin', color: { argb: 'FFE5EAF2' } } };
  });

  rows.forEach((reportRow) => {
    const row = worksheet.addRow([
      reportRow.line,
      reportRow.product,
      reportRow.planned,
      reportRow.actual,
      reportRow.efficiency / 100,
      reportRow.status,
    ]);
    row.getCell(3).numFmt = '#,##0';
    row.getCell(4).numFmt = '#,##0';
    row.getCell(5).numFmt = '0.0%';
    row.eachCell((cell) => {
      cell.alignment = { vertical: 'middle' };
      cell.border = { bottom: { style: 'hair', color: { argb: 'FFE5EAF2' } } };
    });
  });

  worksheet.autoFilter = {
    from: { row: 4, column: 1 },
    to: { row: 4 + rows.length, column: REPORT_COLUMNS.length },
  };

  return workbook.xlsx.writeBuffer();
}

export async function downloadXlsx(rows) {
  const buffer = await createXlsxBuffer(rows);
  saveAs(
    new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    }),
    'Production_Summary_Report.xlsx'
  );
}

export async function downloadPdf(rows) {
  const body = [
    REPORT_COLUMNS.map(({ header }) => ({ text: header, style: 'tableHeader' })),
    ...rows.map((row) => [
      row.line,
      row.product,
      row.planned.toLocaleString(),
      row.actual.toLocaleString(),
      `${row.efficiency.toFixed(1)}%`,
      row.status,
    ]),
  ];

  const documentDefinition = {
    pageOrientation: 'landscape',
    content: [
      { text: REPORT_TITLE, style: 'title' },
      { text: `Report generation date: ${getGenerationDate()}`, style: 'date' },
      {
        table: { headerRows: 1, widths: ['*', '*', 'auto', 'auto', 'auto', 'auto'], body },
        layout: 'lightHorizontalLines',
      },
    ],
    styles: {
      title: { fontSize: 17, bold: true, color: '#111827', margin: [0, 0, 0, 5] },
      date: { fontSize: 9, color: '#64748B', margin: [0, 0, 0, 16] },
      tableHeader: { bold: true, color: '#FFFFFF', fillColor: '#2065D1', fontSize: 9 },
    },
    defaultStyle: { fontSize: 9 },
  };

  await pdfMake.createPdf(documentDefinition).download('Production_Summary_Report.pdf');
}
