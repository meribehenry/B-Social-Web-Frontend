import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/roboto';
import './index.css';
 
export function Temp() {
  return <h1 className="p-5 text-2xl font-bold">B-Social starts here</h1>;
}
 
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Temp />
  </StrictMode>,
);
