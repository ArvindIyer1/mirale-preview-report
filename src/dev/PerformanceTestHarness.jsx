import { Fragment, useMemo, useState } from 'react';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Box, Container, FormControl, InputLabel, MenuItem, Paper, Select, Typography } from '@mui/material';
import App from '../App.jsx';
import { MAX_PREVIEW_ROWS } from '../reportPreview.js';
import { createPerformanceTestReport, PERFORMANCE_DATASET_SIZES } from './performanceTestData.js';

function renderPdfPreviewNotice(tables) {
  const truncatedTables = tables?.filter((table) => table.rows.length > MAX_PREVIEW_ROWS) || [];
  if (truncatedTables.length === 0) return null;

  return (
    <Box
      role='status'
      sx={{
        flex: '0 0 auto',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.25,
        px: { xs: 2, sm: 3 },
        py: 1.25,
        borderTop: '1px solid #E5EAF2',
        bgcolor: '#F3F7FD',
      }}
    >
      <InfoOutlinedIcon
        aria-hidden='true'
        sx={{
          fontSize: 16,
          color: '#64748B',
          mt: '2px',
          flexShrink: 0,
        }}
      />
      <Box sx={{ minWidth: 0, flex: '1 1 auto' }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: 2,
            rowGap: 0.25,
          }}
        >
          {truncatedTables.map((table, index) => (
            <Fragment key={`${table.title}-${index}`}>
              {index > 0 && (
                <Box
                  component='span'
                  aria-hidden='true'
                  sx={{
                    display: { xs: 'none', md: 'inline-block' },
                    width: '1px',
                    height: 12,
                    bgcolor: '#CBD5E1',
                  }}
                />
              )}
              <Typography
                component='span'
                sx={{
                  fontFamily: 'inherit',
                  color: '#263445',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {`${table.title} — Showing ${MAX_PREVIEW_ROWS.toLocaleString('en-US')} of ${table.rows.length.toLocaleString('en-US')} rows`}
              </Typography>
            </Fragment>
          ))}
        </Box>
        <Typography
          component='p'
          sx={{
            fontFamily: 'inherit',
            m: 0,
            mt: 0.25,
            color: '#64748B',
            fontSize: '0.75rem',
            lineHeight: 1.4,
          }}
        >
          Download the report to access all rows.
        </Typography>
      </Box>
    </Box>
  );
}

function PerformanceTestHarness() {
  const [datasetSize, setDatasetSize] = useState(PERFORMANCE_DATASET_SIZES[0]);
  const testReport = useMemo(() => createPerformanceTestReport(datasetSize), [datasetSize]);
  const testReportCatalog = useMemo(() => ({
    [testReport.title]: testReport.tables,
  }), [testReport]);

  return (
    <Box>
      <Container maxWidth='lg' sx={{ pt: 2 }}>
        <Paper elevation={0} sx={{ p: 2, border: '1px solid #E5EAF2', borderRadius: 2 }}>
          <Typography component='h1' variant='subtitle1' sx={{ mb: 1, color: '#111827', fontWeight: 700 }}>
            Development performance test
          </Typography>
          <FormControl size='small' sx={{ minWidth: { xs: '100%', sm: 240 } }}>
            <InputLabel id='performance-dataset-size-label'>Total dataset rows</InputLabel>
            <Select
              labelId='performance-dataset-size-label'
              id='performance-dataset-size'
              value={datasetSize}
              label='Total dataset rows'
              onChange={(event) => setDatasetSize(Number(event.target.value))}
            >
              {PERFORMANCE_DATASET_SIZES.map((size) => (
                <MenuItem key={size} value={size}>{size.toLocaleString()} rows</MenuItem>
              ))}
            </Select>
          </FormControl>
          <Typography component='p' variant='body2' sx={{ mt: 1, mb: 0, color: '#64748B' }}>
            Rows are split 80/20 between production and shift tables. Select PDF or XLSX in the report panel below.
          </Typography>
        </Paper>
      </Container>
      <App
        key={datasetSize}
        reportDataOverride={testReportCatalog}
        reportTitleOverride={testReport.title}
        renderPdfPreviewNotice={renderPdfPreviewNotice}
      />
    </Box>
  );
}

export default PerformanceTestHarness;
