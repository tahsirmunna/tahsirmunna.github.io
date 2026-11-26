import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './phd.css';
import PhdProjectApp from './phd/PhdProjectApp';

createRoot(document.getElementById('phd-root')!).render(
  <StrictMode>
    <PhdProjectApp />
  </StrictMode>,
);
