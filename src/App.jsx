import { useEffect, useRef, useState } from 'react';
import { useSnackbar } from 'notistack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
  Box, Button, CircularProgress, Container, Dialog, DialogActions, DialogContent,
  FormControl, MenuItem, Paper, Select, Typography,
} from '@mui/material';
import { REPORT_TITLE, reportData } from './data/reports/index.js';
import { createPdfBlob, createXlsxArtifact, downloadPdf, downloadXlsx, downloadXlsxBuffer, prepareReport } from './reportExport.js';
import { getPreviewLimitMessage, MAX_PREVIEW_ROWS } from './reportPreview.js';
import useXlsxPreview from './XlsxPreview.jsx';
import './App.css';

/* eslint-disable react/prop-types */
function App({ reportDataOverride = reportData, reportTitleOverride = REPORT_TITLE, renderPdfPreviewNotice = null } = {}) {
  const [format, setFormat] = useState('PDF');
  const [reportType, setReportType] = useState(reportTitleOverride);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [preparedTables, setPreparedTables] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [xlsxBuffer, setXlsxBuffer] = useState(null);
  const [xlsxSheets, setXlsxSheets] = useState(null);
  const [previewError, setPreviewError] = useState(false);
  const generationId = useRef(0);
  const downloadInProgress = useRef(false);
  const { enqueueSnackbar } = useSnackbar();
  const excludedReports = Object.keys(reportDataOverride).filter((name) => name !== reportTitleOverride);
  const canPreview = !excludedReports.includes(reportType);
  const xlsxPreview = useXlsxPreview(xlsxSheets);
  const reportSource = reportDataOverride[reportType];

  const releasePreview = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setPdfUrl(null);
    setXlsxBuffer(null);
    setXlsxSheets(null);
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
    setXlsxBuffer(null);
    setXlsxSheets(null);
    setPreviewError(false);
    setPreviewOpen(true);
    try {
      const prepared = prepareReport(reportSource);
      setPreparedTables(prepared);
      let nextPdfUrl = null;
      if (format === 'PDF') {
        const blob = await createPdfBlob(prepared, reportTitleOverride, MAX_PREVIEW_ROWS);
        nextPdfUrl = URL.createObjectURL(blob);
      } else {
        const artifact = await createXlsxArtifact(prepared);
        if (generationId.current === activeGeneration) {
          setXlsxBuffer(artifact.buffer);
          setXlsxSheets(artifact.sheets);
        }
      }
      if (generationId.current !== activeGeneration) {
        if (nextPdfUrl) URL.revokeObjectURL(nextPdfUrl);
        return;
      }
      setPdfUrl(nextPdfUrl);
    } catch {
      if (generationId.current === activeGeneration) {
        setPreviewError(true);
        enqueueSnackbar('Unable to generate the report preview. Please try again.', { variant: 'error', autoHideDuration: 5000 });
      }
    } finally {
      if (generationId.current === activeGeneration) setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (downloadInProgress.current) return;
    downloadInProgress.current = true;
    setIsDownloading(true);
    const downloadFormat = format;
    try {
      const data = preparedTables || prepareReport(reportSource);
      if (downloadFormat === 'XLSX' && previewOpen && xlsxBuffer) downloadXlsxBuffer(xlsxBuffer);
      else if (downloadFormat === 'XLSX') await downloadXlsx(data);
      else await downloadPdf(data, reportTitleOverride);
      enqueueSnackbar(
        downloadFormat === 'XLSX' ? 'Excel report downloaded successfully.' : 'PDF downloaded successfully.',
        { variant: 'success' },
      );
    } catch {
      enqueueSnackbar(`Unable to generate the ${downloadFormat} report. Please try again.`, { variant: 'error', autoHideDuration: 5000 });
    } finally {
      downloadInProgress.current = false;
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
                  <MenuItem value={reportTitleOverride}>{reportTitleOverride}</MenuItem>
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
            {canPreview && <Button variant='contained' color='primary' className='preview-button' disabled={isGenerating} onClick={handlePreview} startIcon={<VisibilityIcon />}>
              {isGenerating ? 'Preparing…' : 'Preview'}
            </Button>}
            <Button variant='outlined' className='save-button' disabled={isDownloading} onClick={handleDownload} startIcon={<DownloadIcon />}>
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
        aria-label={`${format} report preview`}
        className={`preview-dialog ${format === 'PDF' ? 'pdf-preview-dialog' : 'xlsx-preview-dialog'}`}
      >
        <DialogContent className='preview-dialog-content' dividers>
          {isGenerating ? <Box className='table-empty-state'><CircularProgress /><Typography>Preparing report preview…</Typography></Box> : null}
          {!isGenerating && previewError && <Box className='table-empty-state'><Typography component='p'>Unable to generate the report preview. Please try again.</Typography></Box>}
          {!isGenerating && !previewError && preparedTables?.every((table) => tableRowCount(table) === 0) && (
            <Box className='table-empty-state'><Typography component='p'>No report data is available for this report.</Typography></Box>
          )}
          {!isGenerating && !previewError && format === 'XLSX' && xlsxPreview}
          {!previewError && format === 'PDF' && pdfUrl && <Box component='iframe' title='PDF report preview' src={pdfUrl} className='pdf-preview-frame' />}
          {!isGenerating && !previewError && format === 'PDF' && (
            renderPdfPreviewNotice
              ? renderPdfPreviewNotice(preparedTables)
              : preparedTables?.map((table, tableIndex) => {
                const previewLimitMessage = getPreviewLimitMessage(table.rows.length);
                return previewLimitMessage && (
                  <Typography key={`${table.title}-${tableIndex}`} component='p' role='status' className='preview-row-limit-message'>
                    {previewLimitMessage}
                  </Typography>
                );
              })
          )}
        </DialogContent>
        <DialogActions className='preview-dialog-actions'>
          <Button onClick={closePreview} className='back-button' startIcon={<ArrowBackIcon />}>Back</Button>
          <Button onClick={handleDownload} disabled={isDownloading} variant='contained' className='dialog-download-button' startIcon={<DownloadIcon />}>{isDownloading ? 'Preparing…' : 'Download'}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
/* eslint-enable react/prop-types */

export default App;
