// --- BAGIAN 1: DINAMISASI PROFIL (Tantangan 2) ---
// Ambil elemen input dan display nama
const inputNama = document.getElementById('update-nama');
const displayNama = document.getElementById('nama-display');

// Dengerin pas user lagi ngetik (event input)
inputNama.addEventListener('input', function() {
    // Kalau input kosong, balikin ke nama default biar gak aneh
    if (inputNama.value.trim() === "") {
        displayNama.innerText = "Mahasiswa TI";
    } else {
        // Ganti teks di Hero secara real-time sesuai ketikan 
        displayNama.innerText = inputNama.value;
    }
});


// --- BAGIAN 2: PENGELOLAAN PESAN & VALIDASI (Tantangan 1 & 3) ---
const formKontak = document.getElementById('form-kontak');
const daftarPesan = document.getElementById('daftar-pesan');
const errorPesan = document.getElementById('error-pesan');

formKontak.addEventListener('submit', function(event) {
    // Matiin reload halaman biar data gak ilang 
    event.preventDefault();

    // Ambil data dari form
    const nama = document.getElementById('pengirim').value;
    const subjek = document.getElementById('subjek').value;
    const isiPesan = document.getElementById('pesan').value;

    // Validasi: Cek kalau pesan kurang dari 10 karakter [cite: 55]
    if (isiPesan.length < 10) {
        errorPesan.style.display = 'block'; // Munculin warning
        return; // Stop fungsi di sini (batal kirim)
    } else {
        errorPesan.style.display = 'none'; // Sembunyiin warning kalau udah bener
    }

    // Kalau ada pesan masuk, hapus tulisan "Belum ada pesan"
    const emptyMsg = document.querySelector('.empty-msg');
    if (emptyMsg) emptyMsg.remove();

    // Bikin elemen kartu baru buat inbox 
    const kartuPesan = document.createElement('div');
    kartuPesan.classList.add('msg-item');

    // Tantangan 3: Kasih warna beda tiap subjek [cite: 62]
    if (subjek === "Tawaran Proyek") {
        kartuPesan.classList.add('bg-proyek'); // Hijau
    } else if (subjek === "Tanya-Jawab") {
        kartuPesan.classList.add('bg-tanya'); // Biru
    }

    // Isi konten kartunya
    kartuPesan.innerHTML = `
        <h4>${nama}</h4>
        <small>Perihal: ${subjek}</small>
        <p>${isiPesan}</p>
    `;

    // Masukin ke daftar inbox (paling atas biar up-to-date) [cite: 15]
    daftarPesan.prepend(kartuPesan);

    // Reset form biar bersih lagi setelah kirim
    formKontak.reset();
});