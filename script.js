// Data Bencana (Dari Langkah 1)
const DATA_BENCANA = [
    { "id": 1, "jenis": "Banjir", "wilayah": "DKI Jakarta", "lokasi": "Jatinegara, Jaktim", "lat": -6.2200, "lon": 106.8700, "tanggal": "Jan 2026", "keterangan": "Banjir kiriman akibat luapan Sungai Ciliwung. Ketinggian air 150 cm di permukiman padat.", "berita": "Warga Jatinegara kembali terendam, BPBD siagakan perahu karet." },
    { "id": 2, "jenis": "Banjir", "wilayah": "Jawa Tengah", "lokasi": "Kab. Pati", "lat": -6.7400, "lon": 111.0400, "tanggal": "Jan 2026", "keterangan": "Banjir akibat jebolnya tanggul. Ribuan hektar sawah terendam.", "berita": "Tanggul jebol di Pati, kerugian pertanian capai miliaran rupiah." },
    { "id": 3, "jenis": "Karhutla", "wilayah": "Kalimantan Barat", "lokasi": "Kab. Ketapang", "lat": -1.8200, "lon": 109.9700, "tanggal": "Okt 2025", "keterangan": "Kebakaran lahan gambut musiman. Kualitas udara di beberapa kota menurun drastis.", "berita": "Satgas Karhutla: Titik api masih terdeteksi di Ketapang, kabut asap menyelimuti." },
    { "id": 4, "jenis": "Gempa Bumi", "wilayah": "Bali", "lokasi": "Buleleng", "lat": -8.1000, "lon": 115.0000, "tanggal": "Des 2025", "keterangan": "Gempa Magnitudo 5.3, berpusat di laut, tidak berpotensi tsunami. Beberapa kerusakan ringan pada bangunan.", "berita": "Warga Buleleng panik, BMKG imbau tetap tenang pasca gempa." },
    { "id": 5, "jenis": "Longsor", "wilayah": "Jawa Barat", "lokasi": "Kab. Bandung Barat", "lat": -6.8200, "lon": 107.4500, "tanggal": "Nov 2025", "keterangan": "Longsor menutup akses jalan provinsi. Evakuasi material dilakukan 24 jam.", "berita": "Akses jalan Bandung-Cianjur tertutup longsor, antrean kendaraan tak terhindarkan." },
    { "id": 6, "jenis": "Banjir", "wilayah": "Sumatera Utara", "lokasi": "Kota Medan", "lat": 3.5900, "lon": 98.6700, "tanggal": "Jan 2026", "keterangan": "Banjir rob di kawasan pesisir Medan. Aktivitas pelabuhan terganggu.", "berita": "BMKG peringatkan gelombang tinggi dan potensi banjir rob di Medan." },
    { "id": 7, "jenis": "Gempa Bumi", "wilayah": "Maluku Utara", "lokasi": "Halmahera", "lat": 0.5000, "lon": 127.8000, "tanggal": "Nov 2025", "keterangan": "Gempa Magnitudo 6.1. Tidak ada laporan kerusakan parah, tetapi guncangan terasa kuat.", "berita": "Waspada Gempa Malut, ahli ingatkan risiko di wilayah patahan aktif." },
    { "id": 8, "jenis": "Karhutla", "wilayah": "Riau", "lokasi": "Kab. Pelalawan", "lat": 0.0500, "lon": 102.5000, "tanggal": "Okt 2025", "keterangan": "Fokus penanganan asap lintas batas. BNPB kerahkan water bombing.", "berita": "Kondisi udara Riau memburuk, sekolah diliburkan akibat kabut asap." },
    { "id": 9, "jenis": "Longsor", "wilayah": "Sulawesi Selatan", "lokasi": "Kab. Tana Toraja", "lat": -3.0000, "lon": 119.8000, "tanggal": "Des 2025", "keterangan": "Longsor menerjang jalur wisata Tana Toraja. Korban jiwa dilaporkan.", "berita": "Tragedi Longsor Tana Toraja: Proses evakuasi terhambat cuaca." }
];

// Inisialisasi Peta
var map = L.map('map').setView([-2.5, 118.5], 5); 
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// DOM Elements
const dataDisplay = document.getElementById('data-display');
const cardsContainer = document.getElementById('cards-container');
const jenisFilter = document.getElementById('jenisFilter');
const wilayahFilter = document.getElementById('wilayahFilter');
const countDisplay = document.getElementById('count-display');
let markersGroup = new L.LayerGroup(); // Group untuk Marker, agar mudah dihapus/dibuat ulang saat filter
map.addLayer(markersGroup);

// Mengisi Opsi Filter
function populateFilters() {
    const jenisSet = new Set(DATA_BENCANA.map(item => item.jenis));
    const wilayahSet = new Set(DATA_BENCANA.map(item => item.wilayah));

    jenisSet.forEach(jenis => {
        const option = document.createElement('option');
        option.value = jenis;
        option.textContent = jenis;
        jenisFilter.appendChild(option);
    });

    wilayahSet.forEach(wilayah => {
        const option = document.createElement('option');
        option.value = wilayah;
        option.textContent = wilayah;
        wilayahFilter.appendChild(option);
    });
}

// Fungsi Utama: Render Peta dan Card Berdasarkan Filter
function renderMapAndCards() {
    const selectedJenis = jenisFilter.value;
    const selectedWilayah = wilayahFilter.value;

    // 1. Filter Data
    const filteredData = DATA_BENCANA.filter(item => {
        const matchJenis = selectedJenis === "Semua" || item.jenis === selectedJenis;
        const matchWilayah = selectedWilayah === "Semua" || item.wilayah === selectedWilayah;
        return matchJenis && matchWilayah;
    });

    // 2. Update Ringkasan (Sidebar)
    dataDisplay.innerHTML = `
        <p>Total Kejadian (<span style="color: ${selectedJenis === "Semua" ? 'var(--accent-color)' : 'var(--primary-color)'}">Filter</span>): <b>${filteredData.length}</b></p>
        <p>Total Data Tersedia: <b>${DATA_BENCANA.length}</b></p>
        <p>Wilayah Terfilter: <b>${selectedWilayah}</b></p>
    `;

    // 3. Render Card (Clear dan Buat Ulang)
    cardsContainer.innerHTML = '';
    countDisplay.textContent = filteredData.length;
    let markers = {}; 

    if (filteredData.length === 0) {
        cardsContainer.innerHTML = '<p style="padding: 20px;">Tidak ada data bencana yang cocok dengan filter Anda.</p>';
    }

    // 4. Render Marker Peta (Clear dan Buat Ulang)
    markersGroup.clearLayers(); 
    
    filteredData.forEach(item => {
        // A. Marker di Peta
        var marker = L.marker([item.lat, item.lon]).addTo(markersGroup); // Tambahkan ke Group

        // Popup dengan Informasi Berita
        marker.bindPopup(
            `<b>[${item.jenis}] ${item.lokasi}, ${item.wilayah}</b><br>` + 
            `Tanggal: ${item.tanggal}<br>` +
            `Keterangan: ${item.keterangan}<br>` +
            `<hr style="border-top: 1px dashed #ccc;"><b>Berita:</b> ${item.berita}`
        );
        markers[item.id] = marker; 

        // B. Buat Card
        const card = document.createElement('div');
        card.classList.add('flood-card');
        card.setAttribute('data-id', item.id);
        
        card.innerHTML = `
            <div class="card-title">[${item.jenis}] ${item.lokasi}</div>
            <div class="card-info-detail">Wilayah: ${item.wilayah} | Tanggal: ${item.tanggal}</div>
            <div class="card-info-detail">Keterangan: ${item.keterangan}</div>
            <div class="card-berita">📰 ${item.berita}</div>
        `;
        
        // C. Interaksi Card ke Peta
        card.addEventListener('click', function() {
            const selectedMarker = markers[item.id];
            map.flyTo(selectedMarker.getLatLng(), 10, { duration: 1.5 }); 
            selectedMarker.openPopup(); 
            
            // Scroll ke tengah
            cardsContainer.scrollTo({
                left: card.offsetLeft - (cardsContainer.offsetWidth / 2) + (card.offsetWidth / 2),
                behavior: 'smooth'
            });
        });

        cardsContainer.appendChild(card);
    });

    // Sesuaikan view peta agar mencakup semua marker yang terfilter (jika ada)
    if (filteredData.length > 0) {
        const bounds = markersGroup.getBounds();
        if (bounds.isValid()) {
             map.flyToBounds(bounds, { padding: [50, 50], maxZoom: 8, duration: 2 });
        }
    } else {
        // Kembali ke view Indonesia jika tidak ada data
        map.flyTo([-2.5, 118.5], 5, { duration: 1.5 });
    }
}

// Tambahkan Event Listener ke Filter
jenisFilter.addEventListener('change', renderMapAndCards);
wilayahFilter.addEventListener('change', renderMapAndCards);

// Panggil fungsi inisialisasi saat halaman dimuat
populateFilters();
renderMapAndCards(); // Panggil pertama kali untuk menampilkan semua data