import "bootstrap/dist/css/bootstrap.min.css"
import Navbar from "./components/Navbar"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import React from "react";
import Beranda from "./components/pages/Beranda";
import Galeri from "./components/pages/Galeri";
import BukuTamu from "./components/pages/BukuTamu";
import DataSiswa from "./components/pages/DataSiswa";
import Tables from "./components/Tables";

export default function App(){
  return(
    <React.StrictMode>
      <BrowserRouter>
        <div>
          {/* Navbar memberikan detail url */}
          <Navbar/>
          {/* Menangkap url dan menyesuaikan ke halaman di body */}
          <Tables/>
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/galeri" element={<Galeri />} />
            <Route path="/buku-tamu" element={<BukuTamu />} />
            <Route path="/data-siswa" element={<DataSiswa />} />
          </Routes>
        </div>
      </BrowserRouter>
    </React.StrictMode> 
    
  )
}