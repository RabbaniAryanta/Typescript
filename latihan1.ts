interface Order {
    id: number
    customer: string
    menu: string
    qty: number
    price: number
}

const orders: Order[] =[
    {id: 1, customer: "Andi", menu: "Nasi Goreng", qty: 2, price: 20000},
    {id: 2, customer: "Budi", menu: "Mie Ayam", qty: 1, price: 15000},
    {id: 3, customer: "Citra", menu: "aEs Teh", qty: 3, price: 5000},
    {id: 4, customer: "Andi", menu: "Es Jeruk", qty: 1, price: 8000}
]

// Menambahkan total harga (qty * price)
const orderTotal = orders.map(x => ({ ...x, total: x.qty * x.price }));
console.log("Orders + total:", orderTotal);

// Array baru: { customer, total }
const csTotal = orderTotal.map(x => ({ customer: x.customer, total: x.total }));
console.log("Customer + total:", csTotal);

// Memfilter pesanan dengan qty > 1
const qty1 = orders.filter(x => x.qty > 1);
console.log("Qty > 1:", qty1);