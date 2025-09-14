import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import './index.css'; 
import HomePage from './HomePage.jsx';



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
  </BrowserRouter>
)
