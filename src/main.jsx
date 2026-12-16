import React from 'react';
import ReactDOM from 'react-dom';
import Slide from '@mui/material/Slide';
import { SnackbarProvider } from 'notistack';
import './index.css';
import App from './App.jsx';

const isPerformanceTestMode = import.meta.env.DEV
  && new URLSearchParams(window.location.search).get('performanceTest') === '1';
const AppEntry = isPerformanceTestMode
  ? React.lazy(() => import('./dev/PerformanceTestHarness.jsx'))
  : App;

/* eslint-disable react/prop-types */
const ToastTransition = React.forwardRef(function ToastTransition(props, ref) {
  const { children, in: isOpen, ...slideProps } = props;

  return (
    <Slide {...slideProps} ref={ref} in={isOpen}>
      {React.cloneElement(children, {
        style: {
          ...children.props.style,
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 180ms ease',
        },
      })}
    </Slide>
  );
});
/* eslint-enable react/prop-types */

ReactDOM.render(
  <React.StrictMode>
    <SnackbarProvider
      maxSnack={3}
      autoHideDuration={3000}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      TransitionComponent={ToastTransition}
      transitionDuration={{ enter: 225, exit: 180 }}
      classes={{ containerAnchorOriginTopRight: 'report-toast-container' }}
    >
      <React.Suspense fallback={null}>
        <AppEntry />
      </React.Suspense>
    </SnackbarProvider>
  </React.StrictMode>,
  document.getElementById('root')
);
