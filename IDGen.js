// bikin huruf a - z pake ASCII (American Standard Code for Information Interchange), kode huruf itu dimulai dari 65 untuk A, dst

let huruf = Array.from({length: 26}, (_, i ) => String.fromCharCode(65 + i));
let angka = Array.from({length: 10}, (_, i ) => String(i));

let hasil = [];
for (let h of huruf) {
    for (let a of angka) {
        // hasil.push(h + a);
        for (let a2 of angka) {
            hasil.push(h + a + a2)
        }
    }
}

// contoh mau 4 id
console.log(hasil.slice(0, 4))