import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';

import App from './App';
import Home from './pages/home/Home';
import CopyDisk from './pages/copy_disk/CopyDisk';

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="/" element={<Home />} />
          <Route path="/copy-disk" element={<CopyDisk />} />
        </Route >
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
