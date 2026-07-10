import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './ThemeContext.jsx';
import ThemePalette from './components/ThemePalette.jsx';
import MainPage from "./pages/MainPage.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";

function App() {
  return (
    <ThemeProvider>
      <ThemePalette />
      <BrowserRouter basename={import.meta.env.MODE === "domain" ? "/" : "/myWebsite/"}>
        <Routes>
          <Route path="/" element={<MainPage/>} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
