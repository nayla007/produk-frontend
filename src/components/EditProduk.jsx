import axios from "axios";
import { useEffect, useState,  } from "react";
import { useParams } from "react-router-dom";

export default function EditProduk() {
    const {id} = useParams();
    const [produk, setProduk] = useState([]);
    const [kodeProduk, setKodeProduk] = useState("" )
    const [namaProduk, setNamaProduk] = useState("")
    const [kategori, setKategori] = useState("")
    const [harga, setHarga] = useState("")
    const [stok, setStok] = useState("")
    const [deskripsi, setDeskripsi] = useState("")
    const [loading, setLoading] = useState(true);

    useEffect(() => { 
        if (id) {
    fetchDataById();
  }
}, [id])

    const fetchDataById = () => {
        axios
        .get(`http://localhost:3000/api/produk/${id}`)
        .then(response => {
            console.log(response.data)
            const myData = response.data;
            setKodeProduk(myData['kode_produk']);
            setNamaProduk(myData['nama_produk']);
            setKategori(myData['kategori']);
            setHarga(myData['harga']);
            setStok(myData['stok']);
            setDeskripsi(myData['deskripsi']);
        })
        .catch(error => {

        })
        .finally(() => {
            setLoading(false);
        })
    }

    const handleUpdate = (e) => {
        e.preventDefault();
        axios
            .put(`http://localhost:3000/api/produk/${id}`,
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
        console.log(response);
        var message = response.data.message
        if (message) {
            alert('Data berhasil di update')
        }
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
            //setLoading(false);
       })
    }
    return(
        <>
        <div className="container mt-4">
            <div className="card">
                <div className="card-header">
                    <h1 className="text-center">Edit Siswa</h1>
                </div>
                    <div className="card-body">
                        <form onSubmit={handleUpdate}>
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
                            <div className="modal-footer justify-content-start">
                            <button type="submit" className="btn btn-primary mt-4">Update</button>
                        </div>
                            
                            </form>
                    </div>
            </div>
        </div>
        
        </>
    )
}