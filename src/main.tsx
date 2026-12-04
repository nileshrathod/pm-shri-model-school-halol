import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  try {
    createRoot(rootElement).render(<App />);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    rootElement.textContent = `Unable to initialize application: ${message}`;
  }
}
