// --- CARA LAMA (ES5) ---
var nama = "Budi";
function sapaES5(user) {
    return "Halo " + user + ", selamat datang!";
}
console.log(sapaES5(nama));

// --- CARA MODERN (ES6) ---
const namaModern = "Budi";
const sapaES6 = (user) => `Halo ${user}, selamat datang di era modern!`;
console.log(sapaES6(namaModern));

// --- LATIHAN: Ubah ke Arrow Function ---
const perkalian = (a, b) => a * b;
console.log(perkalian(4, 5));