// ===== VARIABEL GLOBAL =====
        let studentsData = [];
        let sortedStudents = [];

// ===== INISIALISASI =====
        document.addEventListener('DOMContentLoaded', function() {
            updateStudentInputs();
            
    // Tambahkan event Enter untuk pencarian siswa
            document.getElementById('searchName').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    searchStudent();
                }
            });
        });

// ===== MANAJEMEN INPUT SISWA =====
        function updateStudentInputs() {
            const count = parseInt(document.getElementById('studentCount').value);
            const container = document.getElementById('studentsGrid');
            
            if (count < 1 || count > 100) {
                alert('Jumlah siswa harus antara 1-100!');
                document.getElementById('studentCount').value = 10;
                return;
            }

            container.innerHTML = '';

            for (let i = 0; i < count; i++) {
                const studentRow = document.createElement('div');
                studentRow.className = 'student-row';
                studentRow.innerHTML = `
                    <div class="student-number">${i + 1}</div>
                    <input type="text" placeholder="Nama lengkap siswa" id="name_${i}" maxlength="50">
                    <input type="text" placeholder="Kelas (X-1, XI-A)" id="class_${i}" maxlength="10">
                    <input type="number" placeholder="Nilai" id="score_${i}" min="0" max="100" step="0.01">
                    <button class="remove-btn" onclick="removeStudentRow(${i})" title="Hapus siswa ini">Hapus</button>
                `;
                let dataSiswa = [];
                let siswaTerurut = [];
        }

        function removeStudentRow(index) {
                    perbaruiInputSiswa();
            if (currentCount <= 1) {
                    document.getElementById('searchName').addEventListener('keypress', function(e) {
                        if (e.key === 'Enter') {
                            cariSiswa();
                        }
                    });
            updateStudentInputs();
        }

                function perbaruiInputSiswa() {
                    const jumlah = parseInt(document.getElementById('studentCount').value);
                    const wadah = document.getElementById('studentsGrid');
                    if (jumlah < 1 || jumlah > 100) {
                        alert('Jumlah siswa harus antara 1-100!');
                        document.getElementById('studentCount').value = 10;
                        return;
                    }
                    wadah.innerHTML = '';
                    for (let i = 0; i < jumlah; i++) {
                        const barisSiswa = document.createElement('div');
                        barisSiswa.className = 'student-row';
                        barisSiswa.innerHTML = `
                            <div class="student-number">${i + 1}</div>
                            <input type="text" placeholder="Nama lengkap siswa" id="nama_${i}" maxlength="50">
                            <input type="text" placeholder="Kelas (X-1, XI-A)" id="kelas_${i}" maxlength="10">
                            <input type="number" placeholder="Nilai" id="nilai_${i}" min="0" max="100" step="0.01">
                            <button class="remove-btn" onclick="hapusBarisSiswa(${i})" title="Hapus siswa ini">Hapus</button>
                        `;
                        wadah.appendChild(barisSiswa);
                    }
                    const classInput = document.getElementById(`class_${index}`);
                    const scoreInput = document.getElementById(`score_${index}`);
                function hapusBarisSiswa(indeks) {
                    const jumlahSekarang = parseInt(document.getElementById('studentCount').value);
                    if (jumlahSekarang <= 1) {
                        alert('Minimal harus ada 1 siswa!');
                        return;
                    }
                    document.getElementById('studentCount').value = jumlahSekarang - 1;
                    perbaruiInputSiswa();
// ===== ALGORITMA INSERTION SORT =====
        function insertionSort(data, ascending = false) {
    let sortedData = [...data]; // Membuat salinan agar data asli tidak berubah
                function muatDataContoh() {
                    const dataContoh = [
                        { nama: "Ahmad Budi Santoso", kelas: "XII-IPA1", nilai: 87.5 },
                        { nama: "Siti Nurhaliza", kelas: "XII-IPA1", nilai: 92.8 },
                        { nama: "Budi Prasetyo", kelas: "XII-IPS2", nilai: 78.3 },
                        { nama: "Dewi Sartika", kelas: "XII-IPA2", nilai: 95.7 },
                        { nama: "Eka Pratama", kelas: "XII-IPS1", nilai: 88.9 },
                        { nama: "Fitri Handayani", kelas: "XII-IPA1", nilai: 84.2 },
                        { nama: "Gunawan Prakoso", kelas: "XII-IPS2", nilai: 79.6 },
                        { nama: "Hani Wulandari", kelas: "XII-IPA2", nilai: 91.4 }
                    ];
                    const jumlah = dataContoh.length;
                    document.getElementById('studentCount').value = jumlah;
                    perbaruiInputSiswa();
                    setTimeout(() => {
                        dataContoh.forEach((siswa, indeks) => {
                            const inputNama = document.getElementById(`nama_${indeks}`);
                            const inputKelas = document.getElementById(`kelas_${indeks}`);
                            const inputNilai = document.getElementById(`nilai_${indeks}`);
                            if (inputNama) inputNama.value = siswa.nama;
                            if (inputKelas) inputKelas.value = siswa.kelas;
                            if (inputNilai) inputNilai.value = siswa.nilai;
                        });
                    }, 100);
        }

// ===== PROSES DATA DAN RANKING =====
                function insertionSort(data, naik = false) {
                    let dataTerurut = [...data];
                    for (let i = 1; i < dataTerurut.length; i++) {
                        let kunci = dataTerurut[i];
                        let j = i - 1;
                        if (naik) {
                            while (j >= 0 && dataTerurut[j].nilai > kunci.nilai) {
                                dataTerurut[j + 1] = dataTerurut[j];
                                j = j - 1;
                            }
                        } else {
                            while (j >= 0 && dataTerurut[j].nilai < kunci.nilai) {
                                dataTerurut[j + 1] = dataTerurut[j];
                                j = j - 1;
                            }
                        }
                        dataTerurut[j + 1] = kunci;
                    }
                    return dataTerurut;
                const studentClass = classElement.value.trim();
                const score = parseFloat(scoreElement.value);

                function prosesRanking() {
                    dataSiswa = [];
                    document.getElementById('resultsSection').classList.add('hidden');
                    const jumlah = parseInt(document.getElementById('studentCount').value);
                    for (let i = 0; i < jumlah; i++) {
                        const elemenNama = document.getElementById(`nama_${i}`);
                        const elemenKelas = document.getElementById(`kelas_${i}`);
                        const elemenNilai = document.getElementById(`nilai_${i}`);
                        if (!elemenNama || !elemenKelas || !elemenNilai) {
                            continue;
                        }
                        const nama = elemenNama.value.trim();
                        const kelas = elemenKelas.value.trim();
                        const nilai = parseFloat(elemenNilai.value);
                        if (!nama) {
                            alert(`Nama siswa ke-${i + 1} tidak boleh kosong!`);
                            elemenNama.focus();
                            return;
                        }
                        if (!kelas) {
                            alert(`Kelas siswa ke-${i + 1} tidak boleh kosong!`);
                            elemenKelas.focus();
                            return;
                        }
                        if (isNaN(nilai) || nilai < 0 || nilai > 100) {
                            alert(`Nilai siswa ke-${i + 1} harus berupa angka antara 0-100!`);
                            elemenNilai.focus();
                            return;
                        }
                        dataSiswa.push({
                            nama: nama,
                            kelas: kelas,
                            nilai: nilai
                        });
                    }
                    if (dataSiswa.length === 0) {
                        alert('Tidak ada data siswa yang valid!');
                        return;
                    }
                    const urutan = document.getElementById('sortOrder').value;
                    const naik = urutan === 'asc';
                    siswaTerurut = insertionSort(dataSiswa, naik);
                    tampilkanTabelRanking();
                    tampilkanStatistik();
                    document.getElementById('resultsSection').classList.remove('hidden');
                    hapusPencarian();
            clearSearch();
        }

                function tampilkanTabelRanking() {
                    const tbody = document.getElementById('rankingTableBody');
                    tbody.innerHTML = '';
                    let peringkatSaatIni = 1;
                    siswaTerurut.forEach((siswa, indeks) => {
                        const baris = document.createElement('tr');
                        if (indeks > 0 && siswaTerurut[indeks - 1].nilai === siswa.nilai) {
                            baris.innerHTML = `
                                <td><span class="rank-badge">=</span></td>
                                <td>${siswa.nama}</td>
                                <td>${siswa.kelas}</td>
                                <td>${siswa.nilai.toFixed(2)}</td>
                            `;
                        } else {
                            peringkatSaatIni = indeks + 1;
                            let kelasPeringkat = '';
                            if (peringkatSaatIni === 1) kelasPeringkat = 'gold';
                            else if (peringkatSaatIni === 2) kelasPeringkat = 'silver';
                            else if (peringkatSaatIni === 3) kelasPeringkat = 'bronze';
                            baris.innerHTML = `
                                <td><span class="rank-badge ${kelasPeringkat}">${peringkatSaatIni}</span></td>
                                <td>${siswa.nama}</td>
                                <td>${siswa.kelas}</td>
                                <td>${siswa.nilai.toFixed(2)}</td>
                            `;
                        }
                        tbody.appendChild(baris);
                    });
                    
                    row.innerHTML = `
                function tampilkanStatistik() {
                    const nilaiArray = dataSiswa.map(siswa => siswa.nilai);
                    const totalSiswa = nilaiArray.length;
                    const rataRata = nilaiArray.reduce((jumlah, nilai) => jumlah + nilai, 0) / totalSiswa;
                    const nilaiTertinggi = Math.max(...nilaiArray);
                    const nilaiTerendah = Math.min(...nilaiArray);
                    document.getElementById('totalStudents').textContent = totalSiswa;
                    document.getElementById('avgScore').textContent = rataRata.toFixed(2);
                    document.getElementById('maxScore').textContent = nilaiTertinggi.toFixed(2);
                    document.getElementById('minScore').textContent = nilaiTerendah.toFixed(2);

        function displayStatistics() {
            const scores = studentsData.map(student => student.score);
                function cariSiswa() {
                    const namaCari = document.getElementById('searchName').value.trim().toLowerCase();
                    const hasilDiv = document.getElementById('searchResult');
                    if (!namaCari) {
                        hasilDiv.innerHTML = '<div class="search-result not-found">Mohon masukkan nama siswa yang ingin dicari!</div>';
                        return;
                    }
                    if (siswaTerurut.length === 0) {
                        hasilDiv.innerHTML = '<div class="search-result not-found">Silakan proses ranking terlebih dahulu!</div>';
                        return;
                    }
                    let indeksDitemukan = -1;
                    for (let i = 0; i < siswaTerurut.length; i++) {
                        if (siswaTerurut[i].nama.toLowerCase().includes(namaCari)) {
                            indeksDitemukan = i;
                            break;
                        }
                    }
                    if (indeksDitemukan !== -1) {
                        const siswa = siswaTerurut[indeksDitemukan];
                        let peringkat = indeksDitemukan + 1;
                        for (let i = indeksDitemukan - 1; i >= 0; i--) {
                            if (siswaTerurut[i].nilai === siswa.nilai) {
                                peringkat = i + 1;
                            } else {
                                break;
                            }
                        }
                        hasilDiv.innerHTML = `
                            <div class="search-result found">
                                <strong>✅ Siswa Ditemukan!</strong><br>
                                <strong>Nama:</strong> ${siswa.nama}<br>
                                <strong>Kelas:</strong> ${siswa.kelas}<br>
                                <strong>Nilai:</strong> ${siswa.nilai.toFixed(2)}<br>
                                <strong>Peringkat:</strong> ${peringkat} dari ${siswaTerurut.length} siswa
                            </div>
                        `;
                    } else {
                        hasilDiv.innerHTML = '<div class="search-result not-found">❌ Siswa tidak ditemukan dalam data!</div>';
                    }
                let rank = foundIndex + 1;
                for (let i = foundIndex - 1; i >= 0; i--) {
                function hapusPencarian() {
                    document.getElementById('searchName').value = '';
                    document.getElementById('searchResult').innerHTML = '';
                        break;
                    }
                }
                function formatAngka(angka) {
                    return angka.toFixed(2);
                    <div class="search-result found">
                        <strong>✅ Siswa Ditemukan!</strong><br>
                        <strong>Nama:</strong> ${student.name}<br>
                setTimeout(() => {
                    muatDataContoh();
                }, 500);
                    </div>
                `;
            } else {
                resultDiv.innerHTML = '<div class="search-result not-found">❌ Siswa tidak ditemukan dalam data!</div>';
            }
        }

        function clearSearch() {
            document.getElementById('searchName').value = '';
            document.getElementById('searchResult').innerHTML = '';
        }

// ===== FUNGSI UTILITAS =====
        function formatNumber(num) {
            return num.toFixed(2);
        }

// Otomatis muat data contoh untuk demo
        setTimeout(() => {
            loadSampleData();
        }, 500);
