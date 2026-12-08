// variabel untuk menyimpan porsi kaya
// dengan nilai awal (0)
let porsi = 0

//siapkan aset suara di variabel
let suaraTabung = new Audio("tabung.mp3")
let suaraTarik = new Audio("tarik.mp3") // cek nama file ini, tadi kamu tulis ajakmainnn (3x)
let suaraReset = new Audio("reset.mp3")

function beriUang() {
  //efek suara beri uang 
  suaraTabung.currentTime = 0
  suaraTabung.play()
  
  // 1. ambil teks dari input angka kotak teks
  let teksInput = document.getElementById('input-kaya').value
  
  // 2. ubah string menjadi angka
  let jumlahMakanan = Number(teksInput)
  
  // 3. oprasi penjumlahan angka
  porsi = porsi + jumlahMakanan
  
  updateTampilan()
}

//fungsi untuk menarik uang (uang dikurangi 1)
function ajakKaya() {
  //efek suara tarik uang
  suaraTarik.currentTime = 0
  suaraTarik.play()

  // 1. ambil teks dari input angka kotak teks
  let teksInput = document.getElementById('input-kaya').value

  // 2. ubah string menjadi angka
  let jumlahMakanan = Number(teksInput)

  // 3. operasi pengurangan angka
  porsi = porsi - jumlahMakanan

  // cegah jangan sampai minus
  if (porsi < 0) {
    porsi = 0
  }

  updateTampilan()
}

function reset() {
  //suara reset
  suaraReset.currentTime = 0
  suaraReset.play()
  porsi = 0
  
  updateTampilan()
}

//fungsi untuk memperbarui tampilan html
function updateTampilan() {
  // update angka porsi uang
  document.getElementById('teks-kaya').innerText = porsi
  
  if (porsi >= 5) {
    // ganti gambar uang menjadi 💸💸💸kaya
    document.getElementById('foto-uang').src = "3 koin.jpg"
    
    // menampilkan tulisan KAYA
    document.getElementById('status-uang').innerText = "💸💸💸kaya"
  } else if (porsi >= 2) {
    // ganti gambar uang
    document.getElementById('foto-uang').src = "2 koin.jpg"
    
    // menampilkan tulisan bertambah kaya
    document.getElementById('status-uang').innerText = "💸💸kaya"
  } else {
    // ganti gambar uang
    document.getElementById('foto-uang').src = "1 koin.jpg"
    
    // menampilkan tulisan mulai kaya
    document.getElementById('status-uang').innerText = "💸mulai kaya"
  }
}