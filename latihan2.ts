interface Book {
    id: number,
    judul: string,
    kategori: string,
    harga: number,
    stok: number
}

const books: Book[] = [
    {id: 1, judul:'23.59', kategori: 'Novel', harga: 150_000, stok: 10},
    {id: 2, judul:'Seporsi Mie Ayam Sebelum Mati', kategori: 'Novel', harga: 130_000, stok: 7},
    {id: 3, judul:'Parable', kategori: 'Komik', harga: 80_000, stok: 8}
]

let category = (kategori : string) => books.filter(x => x.kategori === kategori)
console.log(category('Novel'))//output sesuai kategori

let nilaiGudang = books.map(x => ({...x, total: x.harga * x.stok}))
console.log("Total nilai gudang:", nilaiGudang)//total nilai gudang

books.sort((a, b) => b.stok - a.stok)
books[0]!.stok += 10
console.log("Urutkan berdasarkan stok:", books[0])//urutkan berdasarkan stok

let ringkas = books.map(b => `${b.judul} — Rp${b.harga} (Stok: ${b.stok})`)
console.log(ringkas)//konversi ke lebih ringkas

books.forEach(x => {
    console.log(x.judul)
})//menampilkan semua judul