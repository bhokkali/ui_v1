import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import store from './store.js'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { StyledEngineProvider } from '@mui/material/styles';
import * as serviceWorker from './serviceWorker'

const theme = createTheme();

const rootEl = document.getElementById('root')
const root = createRoot(rootEl)

root.render(
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <Provider store={store}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </Provider>
      </ThemeProvider>
    </StyledEngineProvider>
);

if (module.hot) {
  module.hot.accept('./App', () => {
    const NextApp = require('./App').default
    root.render(
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={theme}>
          <Provider store={store}>
            <NextApp />
          </Provider>
        </ThemeProvider>
      </StyledEngineProvider>)
  })
}

serviceWorker.register()
