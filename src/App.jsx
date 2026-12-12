import { useState } from 'react';
import { useSnackbar } from 'notistack';
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { downloadPdf, downloadXlsx, REPORT_COLUMNS, REPORT_TITLE } from './reportExport.js';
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

function App() {
  const [format, setFormat] = useState('PDF');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const previewRows = productionRows.slice(0, 500);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      if (format === 'XLSX') {
        await downloadXlsx(productionRows);
      } else {
        await downloadPdf(productionRows);
      }
    } catch {
      enqueueSnackbar(`Unable to generate the ${format} report. Please try again.`, {
        variant: 'error',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Box className='app-shell'>
      <Box component='header' className='app-header'>
        <Container maxWidth='lg' className='header-content'>
          <Typography component='div' className='brand-name'>
            MirAIe PROFACTORY
          </Typography>
          <Typography component='div' className='page-subtitle'>
            Report Preview &amp; Export
          </Typography>
        </Container>
      </Box>

      <Container component='main' maxWidth='lg' className='page-content'>
        <Box className='page-intro'>
          <Typography component='h1' variant='h4' className='page-title'>
            Report export
          </Typography>
          <Typography component='p' className='page-description'>
            Choose a file format and preview your report before downloading.
          </Typography>
        </Box>

        <Paper component='section' elevation={0} className='report-panel'>
          <Typography component='h2' variant='h6' className='section-title'>
            Export report
          </Typography>
          <Typography component='p' className='report-title'>
            Production Summary Report
          </Typography>
          <Typography component='p' className='supporting-copy'>
            Review the report preview before downloading a copy in your preferred format.
          </Typography>

          <Box className='export-controls'>
            <Box className='format-field'>
              <Typography component='label' id='format-label' className='field-label'>
                File format
              </Typography>
              <FormControl fullWidth>
                <Select
                  aria-labelledby='format-label'
                  value={format}
                  onChange={(event) => setFormat(event.target.value)}
                  inputProps={{ 'aria-label': 'File format' }}
                  className='format-select'
                >
                  <MenuItem value='PDF'>PDF</MenuItem>
                  <MenuItem value='XLSX'>XLSX</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Button
              variant='contained'
              color='primary'
              className='preview-button'
              onClick={() => setPreviewOpen(true)}
            >
              Preview
            </Button>
            <Button
              variant='outlined'
              className='save-button'
              disabled={isDownloading}
              onClick={handleDownload}
            >
              Save / Export
            </Button>
          </Box>
        </Paper>
      </Container>

      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        fullWidth
        maxWidth='xl'
        aria-labelledby='preview-dialog-title'
        className='preview-dialog'
      >
        <DialogTitle id='preview-dialog-title' className='preview-dialog-title'>
          <Box className='dialog-heading'>
            <Box>
              <Typography component='h2' className='dialog-report-title'>
                {REPORT_TITLE}
              </Typography>
              <Typography component='p' className='dialog-format'>
                Preview format: {format}
              </Typography>
            </Box>
            <Typography component='span' className='dialog-row-count'>
              {previewRows.length} production lines
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent className='preview-dialog-content' dividers>
          {previewRows.length > 0 ? (
            <TableContainer className='preview-table-container'>
              <Table aria-label='Production summary report' size='medium' stickyHeader>
                <TableHead>
                  <TableRow>
                    {REPORT_COLUMNS.map((column) => (
                      <TableCell
                        key={column.key}
                        align={column.key === 'planned' || column.key === 'actual' || column.key === 'efficiency' ? 'right' : 'left'}
                      >
                        {column.header}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {previewRows.map((row) => (
                    <TableRow key={row.line} hover>
                      <TableCell>{row.line}</TableCell>
                      <TableCell>{row.product}</TableCell>
                      <TableCell align='right'>{row.planned.toLocaleString()}</TableCell>
                      <TableCell align='right'>{row.actual.toLocaleString()}</TableCell>
                      <TableCell align='right'>{row.efficiency.toFixed(1)}%</TableCell>
                      <TableCell>{row.status}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Box className='table-empty-state'>
              <Typography component='p'>No production data is available for this report.</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions className='preview-dialog-actions'>
          <Button onClick={() => setPreviewOpen(false)} className='back-button'>
            Back
          </Button>
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            variant='contained'
            className='dialog-download-button'
          >
            {isDownloading ? 'Preparing…' : 'Download'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
