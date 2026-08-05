(function() {
  try {
    var desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (!desc || (!desc.set && !desc.writable)) {
      var _fetch = window.fetch;
      Object.defineProperty(window, 'fetch', {
        get: function() {
          return _fetch;
        },
        set: function(v) {
          _fetch = v;
        },
        configurable: true,
        enumerable: true
      });
    }
  } catch (e) {}
})();

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
