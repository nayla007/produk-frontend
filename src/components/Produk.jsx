import { useEffect, useState } from "react"
import axios from "axios"
import { Modal } from "bootstrap/dist/js/bootstrap.bundle.min";
import { useNavigate } from "react-router-dom";
// import { useNavigate } from "react-router-dom";

export default function Produk(){
    const [produk, setProduk] = useState([]);
    // const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("")
    const [kodeProduk, setKodeProduk] = useState("" )
    const [namaProduk, setNamaProduk] = useState("")
    const [kategori, setKategori] = useState("")
    const [harga, setHarga] = useState("")
    const [stok, setStok] = useState("")
    const [deskripsi, setDeskripsi] = useState("")
    const navigate = useNavigate();

    const fetchData = () => {
        axios.get('http://localhost:3000/api/produk')
       .then(response => {
        setProduk(response.data);
        // console.log(response.data);
       })
       .catch(error => {

       })
       .finally(() => {
            // setLoading(false);
       })
    }
    useEffect(() => {
        fetchData();
    }, []);

     const handleSubmit = (e) => {
         e.preventDefault();
         //setLoading(true);
         axios
             .post('http://localhost:3000/api/produk',
             {
                kode_produk: kodeProduk,
                nama_produk: namaProduk,
                kategori: kategori,
                harga: harga,
                stok: stok,
                deskripsi: deskripsi
                
             }
         )
         .then(response => {
             setKodeProduk("")
             setNamaProduk("")
             setKategori("")
             setHarga("")
             setStok("")
             setDeskripsi("")
         // setStudents(response.data);
         console.log(response);
         fetchData();
        })
       .catch(error => {
             console.error("Gagal Menyimpan Data", error);
        })
        .finally(() => {
         const modalEl = document.getElementById("exampleModal");
         const modalInstance = Modal.getOrCreateInstance(modalEl);
         modalInstance.hide();
         document.body.classList.remove('modal-open');
         const backdrops = document.querySelectorAll('modal-backdrops')
         backdrops.forEach(bd => bd.remove())
             // setLoading(false);
        })
     }

    const handleEdit = (id) => {
        navigate(`/edit-produk/${id}`)
     }

     const handleDelete = (id) => {
          const confirmDelete = window.confirm(
       "Apakah kamu yakin menghapus data ini?"
     );

     if(!confirmDelete) return;
    
         axios
         .delete(`http://localhost:3000/api/produk/${id}`)
        
         .then(response => {
            
             fetchData();
             console.log(response);

         })
         .catch(error => {
             console.error(error)
         })

         .finally(() => {
             const newProduct = produk.filter(product => product.id !== id);
             setProduk(newProduct);
         })
     }

     const filteredProduk = produk.filter((p) => 
        p.nama_produk.toLowerCase().includes(search.toLowerCase()) ||
        p.kategori.toLowerCase().includes(search.toLowerCase())
     )

    //  if(loading) {
    //      return (
    //          <div className="spinner-border" role="status">
    //              <span className="visually-hidden">Loading...</span>
    //          </div>
    //      )
    //  }

    return(
        <div>
            <div className="container mt-2">
                <h1 className="text-center">Halaman Produk</h1>
                <div className="card">
                    <div className="card-header">
                        <div className="card-body">
                            <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="cari produk"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            />
                            
                            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                                Tambah Produk
                            </button>
                            <hr />
                            <table className="table table-bordered table-striped table-hover text-center">
                                <thead className="table-dark">
                                    <tr>
                                        <th scope="col">No</th>
                                        <th scope="col">Kode Produk</th>
                                        <th scope="col">Nama Produk</th>
                                        <th scope="col">Kategori</th>
                                        <th scope="col">Harga</th>
                                        <th scope="col">Stok</th>
                                        <th scope="col">Deskripsi</th>
                                        <th scope="col">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProduk.length > 0 ? (
                                        filteredProduk.map((product, index) => (
                                            <tr key={product.id}>
                                                <td>{index + 1}</td>
                                                <td>{product.kode_produk}</td>
                                                <td>{product.nama_produk}</td>
                                                <td>{product.kategori}</td>
                                                <td>Rp. {product.harga}</td>
                                                <td>{product.stok}</td>
                                                <td>{product.deskripsi}</td>
                                                <td>
                                                    <button onClick={() => handleEdit(product.id)} className="btn btn-warning">Edit</button>
                                                    <button onClick={() => handleDelete(product.id)} className="btn btn-danger ms-2">Hapus</button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8">Tidak ada produk ditemukan</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
                <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Tambah Produk</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={handleSubmit}>
                            <div className="form-floating mb-3">
                                <input type="text" className="form-control" 
                                id="floatingInputNama" placeholder="kode.." 
                                value={kodeProduk} onChange={(e) => setKodeProduk(e.target.value)}/>
                                <label htmlFor="floatingInput">Kode Produk</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="text" className="form-control" id="floatingInput" 
                                placeholder="nama..." value={namaProduk} 
                                onChange={(e) => setNamaProduk(e.target.value)}/>
                                <label htmlFor="floatingInput">Nama Produk</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="text" className="form-control" id="floatingInput" 
                                placeholder="kategori..." value={kategori} 
                                onChange={(e) => setKategori(e.target.value)}/>
                                <label htmlFor="floatingInput">Kategori</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="number" className="form-control" id="floatingInput" 
                                placeholder="harga..." value={harga} 
                                onChange={(e) => setHarga(e.target.value)}/>
                                <label htmlFor="floatingInput">Harga</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="number" className="form-control" id="floatingInput" 
                                placeholder="stok..." value={stok} 
                                onChange={(e) => setStok(e.target.value)}/>
                                <label htmlFor="floatingInput">Stok</label>
                            </div>
                            
                            <div className="form-floating">
                                <textarea className="form-control" placeholder="Alamat" 
                                id="floatingTextarea2" style={{height: "100px"}} value={deskripsi}
                                onChange={(e) => setDeskripsi(e.target.value)}>
                                </textarea>
                                <label htmlFor="floatingTextarea2">Deskripsi</label>
                            </div>
                            <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="submit" className="btn btn-primary">Simpan</button>
                        </div>
                            
                            </form>
                            
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}