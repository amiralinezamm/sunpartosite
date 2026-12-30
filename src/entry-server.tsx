import {StrictMode} from 'react';
import {renderToStaticMarkup, renderToString} from 'react-dom/server';
import App from './App.tsx';
import {NotFoundPage} from './components/NotFoundPage';

// Used at build time by scripts/prerender.mjs to bake the page HTML into dist/index.html
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

export function renderNotFound() {
  return renderToStaticMarkup(<NotFoundPage />);
}
