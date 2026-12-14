import { useEffect, useRef, useState } from 'react';
import { useSnackbar } from 'notistack';
import DownloadIcon from '@mui/icons-material/Download';
import {
  Box, Button, CircularProgress, Container, Dialog, DialogActions, DialogContent,
  DialogTitle, FormControl, MenuItem, Paper, Select, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import { createPdfBlob, downloadPdf, downloadPdfBlob, downloadXlsx, prepareReport, productionTables, REPORT_TITLE } from './reportExport.js';
import './App.css';

const productionRows = [
  { line: 'Line 01', product: 'Control Panel A1', planned: 1200, actual: 1168, efficiency: 97.3, status: 'On target' },
  { line: 'Line 02', product: 'Smart Sensor S4', planned: 950, actual: 912, efficiency: 96.0, status: 'On target' },
  { line: 'Line 03', product: 'Motor Drive M2', planned: 780, actual: 701, efficiency: 89.9, status: 'Below plan' },
  { line: 'Line 04', product: 'Gateway Unit G5', planned: 640, actual: 652, efficiency: 101.9, status: 'On target' },
  { line: 'Line 05', product: 'Power Module P8', planned: 1100, actual: 1045, efficiency: 95.0, status: 'On target' },
  { line: 'Line 06', product: 'Display Unit D3', planned: 520, actual: 468, efficiency: 90.0, status: 'Below plan' },
  { line: 'Line 07', product: 'Relay Assembly R2', planned: 860, actual: 838, efficiency: 97.4, status: 'On target' },
  { line: 'Line 08', product: 'Industrial Hub H1', planned: 430, actual: 447, efficiency: 104.0, status: 'Ahead' },
  { line: 'Line 09', product: 'Valve Controller V6', planned: 700, actual: 683, efficiency: 97.6, status: 'On target' },
  { line: 'Line 10', product: 'Safety Module X2', planned: 590, actual: 531, efficiency: 90.0, status: 'Below plan' },
];

const excludedReports = ['Cumulative Energy Report', 'Operator Assignments'];

function App() {
  const [format, setFormat] = useState('PDF');
  const [reportType, setReportType] = useState(REPORT_TITLE);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [preparedTables, setPreparedTables] = useState(null);
  const [pdfBlob, setPdfBlob] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [previewError, setPreviewError] = useState(false);
  const generationId = useRef(0);
  const { enqueueSnackbar } = useSnackbar();
  const canPreview = !excludedReports.includes(reportType);
  const reportSource = reportType === REPORT_TITLE
    ? productionTables.map((table, index) => ({ ...table, rows: index === 0 ? productionRows : table.rows }))
    : [{ title: reportType, columns: [{ header: 'Report', key: 'report' }], rows: [{ report: 'Mock export data' }] }];

  const releasePreview = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setPdfUrl(null);
    setPdfBlob(null);
    setPreparedTables(null);
    setIsGenerating(false);
    setPreviewError(false);
  };

  useEffect(() => () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
  }, [pdfUrl]);

  const closePreview = () => {
    generationId.current += 1;
    setPreviewOpen(false);
    releasePreview();
  };

  const handlePreview = async () => {
    if (isGenerating) return;
    const activeGeneration = generationId.current + 1;
    generationId.current = activeGeneration;
    setIsGenerating(true);
    setPreparedTables(null);
    setPdfBlob(null);
    setPreviewError(false);
    setPreviewOpen(true);
    try {
      const prepared = prepareReport(reportSource);
      setPreparedTables(prepared);
      let nextPdfUrl = null;
      if (format === 'PDF') {
        const blob = await createPdfBlob(prepared);
        nextPdfUrl = URL.createObjectURL(blob);
        if (generationId.current === activeGeneration) setPdfBlob(blob);
      }
      if (generationId.current !== activeGeneration) {
        if (nextPdfUrl) URL.revokeObjectURL(nextPdfUrl);
        return;
      }
      setPdfUrl(nextPdfUrl);
    } catch {
      if (generationId.current === activeGeneration) {
        setPreviewError(true);
        enqueueSnackbar('Unable to generate the report preview. Please try again.', { variant: 'error' });
      }
    } finally {
      if (generationId.current === activeGeneration) setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const data = preparedTables || prepareReport(reportSource);
      if (format === 'XLSX') await downloadXlsx(data);
      else if (previewOpen && pdfBlob) downloadPdfBlob(pdfBlob);
      else await downloadPdf(data);
    } catch {
      enqueueSnackbar(`Unable to generate the ${format} report. Please try again.`, { variant: 'error' });
    } finally {
      setIsDownloading(false);
    }
  };

  const tableRowCount = (table) => table.rows.length;

  return (
    <Box className='app-shell'>
      <Box component='header' className='app-header'>
        <Container maxWidth='lg' className='header-content'>
          <Typography component='div' className='brand-name'>MirAIe PROFACTORY</Typography>
          <Typography component='div' className='page-subtitle'>Report Preview &amp; Export</Typography>
        </Container>
      </Box>
      <Container component='main' maxWidth='lg' className='page-content'>
        <Box className='page-intro'>
          <Typography component='h1' variant='h4' className='page-title'>Report export</Typography>
          <Typography component='p' className='page-description'>Choose a file format and preview your report before downloading.</Typography>
        </Box>
        <Paper component='section' elevation={0} className='report-panel'>
          <Typography component='h2' variant='h6' className='section-title'>Export report</Typography>
          <Typography component='p' className='report-title'>{reportType}</Typography>
          <Typography component='p' className='supporting-copy'>Review the report preview before downloading a copy in your preferred format.</Typography>
          <Box className='export-controls'>
            <Box className='format-field'>
              <Typography component='label' id='report-label' className='field-label'>Report</Typography>
              <FormControl fullWidth>
                <Select aria-labelledby='report-label' value={reportType} onChange={(event) => setReportType(event.target.value)}>
                  <MenuItem value={REPORT_TITLE}>{REPORT_TITLE}</MenuItem>
                  {excludedReports.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>
            <Box className='format-field'>
              <Typography component='label' id='format-label' className='field-label'>File format</Typography>
              <FormControl fullWidth>
                <Select aria-labelledby='format-label' value={format} onChange={(event) => setFormat(event.target.value)}>
                  <MenuItem value='PDF'>PDF</MenuItem><MenuItem value='XLSX'>XLSX</MenuItem>
                </Select>
              </FormControl>
            </Box>
            {canPreview && <Button variant='contained' color='primary' className='preview-button' disabled={isGenerating} onClick={handlePreview}>
              {isGenerating ? 'Preparing…' : 'Preview'}
            </Button>}
            <Button variant='outlined' className='save-button' disabled={isDownloading} onClick={handleDownload}>
              {isDownloading ? 'Preparing…' : 'Save / Export'}
            </Button>
          </Box>
        </Paper>
      </Container>
      <Dialog
        open={previewOpen}
        onClose={closePreview}
        fullWidth
        maxWidth='xl'
        aria-label={format === 'PDF' ? 'PDF report preview' : undefined}
        aria-labelledby={format === 'XLSX' ? 'preview-dialog-title' : undefined}
        className={`preview-dialog ${format === 'PDF' ? 'pdf-preview-dialog' : ''}`}
      >
        {format === 'XLSX' && (
          <DialogTitle id='preview-dialog-title' className='preview-dialog-title'>
            <Box className='dialog-heading'>
              <Box>
                <Typography component='h2' className='dialog-report-title'>{REPORT_TITLE}</Typography>
                <Typography component='p' className='dialog-format'>Preview format: {format}</Typography>
              </Box>
              <Typography component='span' className='dialog-row-count'>{preparedTables?.[0]?.rows.length || 0} production lines</Typography>
            </Box>
          </DialogTitle>
        )}
        <DialogContent className='preview-dialog-content' dividers>
          {isGenerating ? <Box className='table-empty-state'><CircularProgress /><Typography>Preparing report preview…</Typography></Box> : null}
          {!isGenerating && previewError && <Box className='table-empty-state'><Typography component='p'>Unable to generate the report preview. Please try again.</Typography></Box>}
          {!isGenerating && !previewError && preparedTables?.every((table) => tableRowCount(table) === 0) && (
            <Box className='table-empty-state'><Typography component='p'>No report data is available for this report.</Typography></Box>
          )}
          {!isGenerating && !previewError && format === 'XLSX' && preparedTables?.map((table, tableIndex) => {
            const rows = table.rows.slice(0, 500);
            return (
              <Box key={`${table.title}-${tableIndex}`} sx={{ mb: 3 }}>
                <Typography component='h3' variant='h6'>{table.title}</Typography>
                <TableContainer className='preview-table-container'>
                  <Table aria-label={`${table.title} report`} size='medium' stickyHeader>
                    <TableHead><TableRow>{table.columns.map((column) => <TableCell key={column.key}>{column.header}</TableCell>)}</TableRow></TableHead>
                    <TableBody>{rows.map((row, rowIndex) => <TableRow key={`${table.title}-${rowIndex}`} hover>
                      {table.columns.map((column) => <TableCell key={column.key}>{String(row[column.key] ?? '')}</TableCell>)}
                    </TableRow>)}</TableBody>
                  </Table>
                </TableContainer>
                {table.rows.length > 500 && <Typography component='p'>Showing first 500 of {table.rows.length} rows. Download the file for all rows.</Typography>}
              </Box>
            );
          })}
          {!previewError && format === 'PDF' && pdfUrl && <Box component='iframe' title='PDF report preview' src={pdfUrl} className='pdf-preview-frame' />}
        </DialogContent>
        <DialogActions className='preview-dialog-actions'>
          <Button onClick={closePreview} className='back-button'>Back</Button>
          <Button onClick={handleDownload} disabled={isDownloading} variant='contained' className='dialog-download-button' startIcon={<DownloadIcon />}>{isDownloading ? 'Preparing…' : 'Download'}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
