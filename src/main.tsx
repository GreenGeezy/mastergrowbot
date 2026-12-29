import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { loadInitialPage } from './lib/publicRoutes';
import './index.css';
import './site-polish.css';
async function startApp() {
  const root = document.getElementById('root');
  if (!root) throw new Error('Missing root element');
  const initialPage = await loadInitialPage(window.location.pathname);
  const app = <HelmetProvider><BrowserRouter><App initialPage={initialPage} /></BrowserRouter></HelmetProvider>;
  if (root.dataset.prerendered === 'true') hydrateRoot(root, app);
  else createRoot(root).render(app);
}
void startApp();
