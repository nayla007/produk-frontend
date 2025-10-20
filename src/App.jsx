import "bootstrap/dist/css/bootstrap.min.css"
// import Navbar from "./components/Navbar"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import React from "react";
import Produk from "./components/Produk";
// import Beranda from "./components/pages/Beranda";
// import Galeri from "./components/pages/Galeri";
// import BukuTamu from "./components/pages/BukuTamu";
// import DataSiswa from "./components/Produk";
import EditProduk from "./components/EditProduk";

export default function App(){
  return(
    
    <React.StrictMode>
    <BrowserRouter>
      
         <div>
           {/* Navbar memberikan detail url */}
          <Produk/>
           {/* Menangkap url dan menyesuaikan ke halaman di body */}
           <Routes>
             
             <Route path="/edit-produk/:id" element={<EditProduk />} />
           </Routes>
         </div>
       </BrowserRouter>
     </React.StrictMode> 
    
  )
}