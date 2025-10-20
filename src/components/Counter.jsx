function Counter({count, onIncrement, onDecrement}){
    return (
        <div>
            <p>Kamu menekan tombol sebanyak {count} kali</p>
            <button onClick={onIncrement}> 
                Tambah
            </button>
            <button onClick={onDecrement}> 
                kurang
            </button>
        </div>
    )
} 

export default Counter;