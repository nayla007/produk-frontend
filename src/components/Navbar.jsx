import { Link } from "react-router-dom";

export default function Navbar(){
    return(
        <nav className="navbar navbar-expand-lg bg-dark">
        <div className="container-fluid">
            <a className="navbar-brand text-light" href="#">Navbar</a>
            <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav ">
                <Link className="nav-link active text-light" aria-current="page"to="/">Beranda</Link>
                <Link className="nav-link text-light" to="/galeri">Galeri</Link>
                <Link className="nav-link text-light" to="/buku-tamu">Buku Tamu</Link>
                <Link className="nav-link text-light" to="/data-siswa">Data Siswa</Link>
            </div>
            </div>
        </div>
        </nav>
    )
    
}