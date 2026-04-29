import { createApp } from 'vue';

const app = createApp({
    data() {
        return {
            BASEURL: typeof BASEURL !== 'undefined' ? BASEURL : '',
            apiUrl: typeof BASEURL !== 'undefined' ? BASEURL : '',
            jetskis: [],
            rentals: [],
            gallery: [],
            rentalSearchToken: '',
            gallerySearchToken: '',
            rentalSortOrder: 'newest',
            reportYear: new Date().getFullYear(),
            reportMonth: new Date().getMonth().toString(),
            reportRentals: [],
            totalIncome: 0,
            incomeChart: null,
            formJetSki: { id: '', name: '', rider_type: 'single', route: '', price_per_hour: 0, description: '', is_available: true, existing_image: '', modalTitle: 'Tambah Paket Rental' },
            formRental: { id: '', jetski_id: '', customer_name: '', customer_phone: '', rental_date: '', sesi: 1, status: 'active', total_price: 0, existing_payment_proof: '', modalTitle: 'Tambah Transaksi Baru' },
            formGallery: { id: '', caption: '', existing_image: '', modalTitle: 'Unggah Foto Baru' },
            bsModals: {}
        };
    },
    computed: {
        filteredRentals() {
            let result = [...this.rentals];
            if (this.rentalSearchToken) {
                const search = this.rentalSearchToken.toLowerCase();
                result = result.filter(r => 
                    (r.token && r.token.toLowerCase().includes(search)) || 
                    (r.customer_name && r.customer_name.toLowerCase().includes(search))
                );
            }
            result.sort((a, b) => {
                // FORCE: Status 'deleted' harus selalu di paling bawah
                const aIsDeleted = a.status === 'deleted';
                const bIsDeleted = b.status === 'deleted';
                
                if (aIsDeleted && !bIsDeleted) return 1;
                if (!aIsDeleted && bIsDeleted) return -1;
                
                // Jika keduanya deleted atau keduanya tidak deleted, baru gunakan filter user
                if (this.rentalSortOrder === 'newest') return b.id - a.id;
                if (this.rentalSortOrder === 'oldest') return a.id - b.id;
                if (this.rentalSortOrder === 'name_asc') return a.customer_name.localeCompare(b.customer_name);
                if (this.rentalSortOrder === 'name_desc') return b.customer_name.localeCompare(a.customer_name);
                if (this.rentalSortOrder === 'price_high') return parseFloat(b.total_price) - parseFloat(a.total_price);
                if (this.rentalSortOrder === 'price_low') return parseFloat(a.total_price) - parseFloat(b.total_price);
                return 0;
            });
            return result;
        },
        filteredGallery() {
            let result = [...this.gallery];
            if (this.gallerySearchToken) {
                const search = this.gallerySearchToken.toLowerCase();
                result = result.filter(item => 
                    item.caption && item.caption.toLowerCase().includes(search)
                );
            }
            return result;
        },
        reportMonthName() {
            const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
            return months[this.reportMonth] || '';
        }
    },
    watch: {
        'formRental.jetski_id': 'calculateTotalPrice',
        'formRental.sesi': 'calculateTotalPrice'
    },
    methods: {
        async loadAllData() {
            try {
                const base = this.apiUrl;
                const [resJs, resRt, resGl] = await Promise.all([
                    fetch(`${base}/api/jetskis`).then(r => r.json()),
                    fetch(`${base}/api/rentals`).then(r => r.json()),
                    fetch(`${base}/api/gallery`).then(r => r.json())
                ]);
                this.jetskis = resJs;
                this.rentals = resRt;
                this.gallery = resGl;
                this.generateIncomeReport();
            } catch (e) { console.error("Error loading data:", e); }
        },

        showValidationPopup(message) {
            const title = document.getElementById('confirmTitle');
            const body = document.getElementById('confirmMessage');
            const btn = document.getElementById('confirmActionBtn');

            if (!title || !body || !btn || !this.bsModals.confirm) {
                alert(message);
                return;
            }

            title.textContent = 'Validasi Gagal';
            body.textContent = message;
            btn.textContent = 'Mengerti';

            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);

            newBtn.addEventListener('click', () => {
                this.bsModals.confirm.hide();
            });

            this.bsModals.confirm.show();
        },

        showPopup(titleText, message, type = 'error') {
            const title = document.getElementById('confirmTitle');
            const body = document.getElementById('confirmMessage');
            const btn = document.getElementById('confirmActionBtn');
            const icon = document.getElementById('confirmIcon');

            if (!title || !body || !btn || !this.bsModals.confirm) {
                alert(message);
                return;
            }

            title.textContent = titleText;
            body.textContent = message;
            btn.textContent = 'Mengerti';

            if (icon) {
                if (type === 'success') {
                    icon.className = "mx-auto mb-3 bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center";
                    icon.innerHTML = `<i class="bi bi-check-circle-fill fs-2 text-success"></i>`;
                } else {
                    icon.className = "mx-auto mb-3 bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center";
                    icon.innerHTML = `<i class="bi bi-exclamation-triangle-fill fs-2 text-danger"></i>`;
                }
            }

            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);

            newBtn.addEventListener('click', () => {
                this.bsModals.confirm.hide();
            });

            this.bsModals.confirm.show();
        },

        showValidationPopup(message) {
            this.showPopup('Validasi Gagal', message, 'error');
        },

        showSuccessPopup(message) {
            this.showPopup('Berhasil', message, 'success');
        },

        // ========== AESTHETIC CONFIRMATION SYSTEM ==========
        askConfirm(title, message, onConfirm) {
            document.getElementById('confirmTitle').textContent = title;
            document.getElementById('confirmMessage').textContent = message;
            const btn = document.getElementById('confirmActionBtn');
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            newBtn.addEventListener('click', () => {
                onConfirm();
                this.bsModals.confirm.hide();
            });
            this.bsModals.confirm.show();
        },

        // ========== GALLERY METHODS ==========
        openGalleryModal() {
            this.formGallery = { id: '', caption: '', existing_image: '', modalTitle: 'Unggah Foto Galeri Baru' };
            const form = document.getElementById('galleryForm');
            if(form) form.reset();
            const preview = document.getElementById('galleryImagePreview');
            if(preview) preview.innerHTML = '';
            if(this.bsModals.gallery) this.bsModals.gallery.show();
        },
        editGallery(item) {
            this.formGallery = { id: item.id, caption: item.caption, existing_image: item.image_url, modalTitle: 'Ubah Data Galeri' };
            const preview = document.getElementById('galleryImagePreview');
            if(preview && item.image_url) {
                preview.innerHTML = `<img src="${this.apiUrl}/img/gallery/${item.image_url}" class="rounded mt-2 shadow-sm" style="height: 100px; width: 100%; object-fit: cover;">`;
            } else if(preview) {
                preview.innerHTML = '';
            }
            if(this.bsModals.gallery) this.bsModals.gallery.show();
        },
        async saveGallery() {
            const form = document.getElementById('galleryForm');
            if (!form) return;

            const formData = new FormData(form);

            // Validasi: foto wajib dipilih saat tambah baru
            const fileInput = form.querySelector('input[name="gallery_file"]');
            const isNewEntry = !this.formGallery.id;
            if (isNewEntry && (!fileInput || !fileInput.files || fileInput.files.length === 0)) {
                this.showValidationPopup('Foto galeri wajib dipilih');
                return;
            }

            const url = this.formGallery.id ? `${this.apiUrl}/api/updateGallery` : `${this.apiUrl}/api/addGallery`;
            try {
                const res = await fetch(url, { method: 'POST', body: formData });
                const text = await res.text();
                let result;
                try { result = JSON.parse(text); } catch(err) {
                    console.error('Response bukan JSON:', text);
                    this.showValidationPopup('Terjadi kesalahan pada server');
                    return;
                }
                if (result.status === 'success') {
                    this.showSuccessPopup(this.formGallery.id ? 'Foto galeri berhasil diperbarui' : 'Foto berhasil ditambahkan ke galeri');
                    this.loadAllData();
                    this.bsModals.gallery.hide();
                } else {
                    this.showValidationPopup(result.message || 'Gagal menyimpan foto galeri');
                }
            } catch (e) {
                console.error(e);
                this.showValidationPopup('Terjadi kesalahan koneksi ke server');
            }
        },
        async deleteGalleryImage(id) {
            this.askConfirm('Hapus Galeri?', 'Foto ini akan dihapus permanen dari sistem dokumentasi.', async () => {
                const res = await fetch(`${this.apiUrl}/api/deleteGallery/${id}`);
                if((await res.json()).status === 'success') {
                    this.showSuccessPopup('Foto berhasil dihapus');
                    this.loadAllData();
                }
            });
        },

        // ========== RENTAL METHODS ==========
        openRentalModal() {
            this.formRental = { id: '', jetski_id: '', customer_name: '', customer_phone: '', rental_date: new Date().toISOString().split('T')[0], sesi: 1, status: 'active', total_price: 0, existing_payment_proof: '', modalTitle: 'Tambah Transaksi Baru' };
            const form = document.getElementById('rentalForm');
            if(form) form.reset();
            const preview = document.getElementById('paymentProofPreview');
            if(preview) preview.innerHTML = '';
            if(this.bsModals.rental) this.bsModals.rental.show();
        },
        editRental(item) {
            this.formRental = { ...item, existing_payment_proof: item.payment_proof, modalTitle: 'Ubah Transaksi' };
            const preview = document.getElementById('paymentProofPreview');
            if(preview && item.payment_proof) {
                preview.innerHTML = `<img src="${this.apiUrl}/img/payments/${item.payment_proof}" class="rounded mt-2" style="height: 80px;">`;
            }
            if(this.bsModals.rental) this.bsModals.rental.show();
        },
        async saveRental() {
            const form = document.getElementById('rentalForm');
            const formData = new FormData(form);
            formData.set('total_price', this.formRental.total_price);
            const url = this.formRental.id ? `${this.apiUrl}/api/updateRental` : `${this.apiUrl}/api/addRental`;
            try {
                const res = await fetch(url, { method: 'POST', body: formData });
                if((await res.json()).status === 'success') {
                    this.showSuccessPopup('Transaksi berhasil disimpan');
                    this.loadAllData();
                    this.bsModals.rental.hide();
                }
            } catch (e) { console.error(e); }
        },
        async deleteRental(id) {
            this.askConfirm('Batalkan Sewa?', 'Data transaksi ini akan ditandai sebagai dihapus.', async () => {
                const res = await fetch(`${this.apiUrl}/api/deleteRental/${id}`);
                if((await res.json()).status === 'success') {
                    this.showSuccessPopup('Transaksi berhasil dihapus');
                    this.loadAllData();
                }
            });
        },
        calculateTotalPrice() {
            const selected = this.jetskis.find(j => j.id == this.formRental.jetski_id);
            const price = selected ? parseFloat(selected.price_per_hour) : 0;
            this.formRental.total_price = price * (parseInt(this.formRental.sesi) || 0);
        },
        viewPaymentProof(img) {
            const viewer = document.getElementById('viewerImage');
            if(viewer) viewer.src = `${this.apiUrl}/img/payments/${img}`;
            if(this.bsModals.viewer) this.bsModals.viewer.show();
        },

        // ========== JET SKI METHODS ==========
        openJetSkiModal() {
            this.formJetSki = { id: '', name: '', rider_type: 'single', route: '', price_per_hour: '', description: '', is_available: true, existing_image: '', modalTitle: 'Tambah Paket Rental Baru' };
            const form = document.getElementById('jetSkiForm');
            if(form) form.reset();
            const preview = document.getElementById('jetSkiImagePreview');
            if(preview) {
                preview.innerHTML = `
                    <div class="preview-placeholder">
                        <i class="bi bi-image fs-1 opacity-25 mb-2"></i>
                        <span>Belum ada foto terpilih</span>
                    </div>
                `;
            }
            if(this.bsModals.jetski) this.bsModals.jetski.show();
        },
        editJetSki(item) {
            this.formJetSki = { ...item, is_available: item.is_available == 1, existing_image: item.image_url, modalTitle: 'Ubah Paket Rental' };
            const preview = document.getElementById('jetSkiImagePreview');
            if(preview && item.image_url) {
                preview.innerHTML = `<img src="${this.apiUrl}/img/jetski/${item.image_url}" class="rounded shadow-sm">`;
            } else if(preview) {
                preview.innerHTML = `
                    <div class="preview-placeholder">
                        <i class="bi bi-image fs-1 opacity-25 mb-2"></i>
                        <span>Belum ada foto terpilih</span>
                    </div>
                `;
            }
            if(this.bsModals.jetski) this.bsModals.jetski.show();
        },
        
        validateText(value, label, min = 3, max = 50) {
            const text = String(value || '').trim();

            if (!text) {
                this.showValidationPopup(`${label} tidak boleh kosong`);
                return false;
            }

            if (text.length < min || text.length > max) {
                this.showValidationPopup(`${label} harus ${min}-${max} karakter`);
                return false;
            }

            if (!/[a-zA-Z0-9]/.test(text)) {
                this.showValidationPopup(`${label} tidak boleh hanya berisi simbol`);
                return false;
            }

            return true;
        },

        validateJetSkiForm(formData) {
            const name = formData.get('name');
            const riderType = formData.get('rider_type');
            const route = formData.get('route');
            const price = Number(formData.get('price_per_hour'));
            const image = formData.get('image_file');

            if (!this.validateText(name, 'Nama paket', 3, 50)) return false;

            if (!['single', 'couple'].includes(riderType)) {
                this.showValidationPopup('Kategori rider tidak valid');
                return false;
            }

            if (!this.validateText(route, 'Rute perjalanan', 3, 120)) return false;

            if (!price || price <= 0) {
                this.showValidationPopup('Harga paket wajib diisi dan harus lebih dari 0');
                return false;
            }

            if (price < 600000) {
                this.showValidationPopup('Harga paket minimal Rp 600.000');
                return false;
            }

            if (price > 5000000) {
                this.showValidationPopup('Harga paket maksimal Rp 5.000.000');
                return false;
            }

            if (!this.formJetSki.id && (!image || image.size === 0)) {
                this.showValidationPopup('Foto paket wajib dipilih');
                return false;
            }

            if (image && image.size > 0) {
                const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

                if (!allowedTypes.includes(image.type)) {
                    this.showValidationPopup('Foto harus berformat JPG, PNG, atau WEBP');
                    return false;
                }

                if (image.size > 2 * 1024 * 1024) {
                    this.showValidationPopup('Ukuran foto maksimal 2MB');
                    return false;
                }
            }

            return true;
        },

        async saveJetSki() {
            const form = document.getElementById('jetSkiForm');

            if (!form) {
                this.showValidationPopup('Form paket tidak ditemukan');
                return;
            }

            const formData = new FormData(form);

            if (!this.validateJetSkiForm(formData)) return;

            formData.set('is_available', this.formJetSki.is_available ? '1' : '0');

            const url = this.formJetSki.id
                ? `${this.apiUrl}/api/updateJetski`
                : `${this.apiUrl}/api/addJetski`;

            try {
                const res = await fetch(url, {
                    method: 'POST',
                    body: formData
                });

                const text = await res.text();
                let result;

                try {
                    result = JSON.parse(text);
                } catch (err) {
                    console.error('Response bukan JSON:', text);
                    this.showValidationPopup('Data tersimpan, tetapi response server tidak valid. Cek API update/add Jetski.');
                    this.loadAllData();
                    this.bsModals.jetski.hide();
                    return;
                }

                if (result.status === 'success') {
                    this.showSuccessPopup(
                        this.formJetSki.id
                            ? 'Data paket berhasil diperbarui'
                            : 'Paket rental berhasil ditambahkan'
                    );

                    this.loadAllData();
                    this.bsModals.jetski.hide();
                } else {
                    this.showValidationPopup(result.message || 'Gagal menyimpan data paket');
                }

            } catch (e) {
                console.error(e);
                this.showValidationPopup('Terjadi kesalahan koneksi ke server');
            }
        },

        async deleteJetSki(id) {
            this.askConfirm('Hapus Armada?', 'Seluruh data paket rental ini akan dihapus permanen.', async () => {
                const res = await fetch(`${this.apiUrl}/api/deleteJetski/${id}`);
                if((await res.json()).status === 'success') {
                    this.showSuccessPopup('Paket berhasil dihapus');
                    this.loadAllData();
                }
            });
        },

        // ========== INCOME REPORT ==========
        generateIncomeReport() {
            const year = parseInt(this.reportYear);
            const month = parseInt(this.reportMonth);
            this.reportRentals = this.rentals.filter(r => {
                const d = new Date(r.rental_date);
                return d.getFullYear() === year && d.getMonth() === month && r.status === 'completed';
            });
            this.totalIncome = this.reportRentals.reduce((sum, r) => sum + parseFloat(r.total_price), 0);
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const dailyData = Array(daysInMonth).fill(0);
            this.reportRentals.forEach(r => {
                const day = new Date(r.rental_date).getDate();
                dailyData[day - 1] += parseFloat(r.total_price);
            });
            this.updateChart(Array.from({length: daysInMonth}, (_, i) => i + 1), dailyData);
        },
        updateChart(labels, data) {
            const ctx = document.getElementById('incomeChart');
            if (!ctx) return;
            if (this.incomeChart) this.incomeChart.destroy();
            this.incomeChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Income', data: data, borderColor: '#ff8c00', backgroundColor: 'rgba(255, 140, 0, 0.1)', fill: true, tension: 0.4, borderWidth: 3
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
                    scales: {
                        y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#888' } },
                        x: { grid: { display: false }, ticks: { color: '#888' } }
                    }
                }
            });
        },

        // ========== UTILS ==========
        formatCurrency(val) { return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val || 0); },
        formatDate(dateStr) { return dateStr ? new Date(dateStr).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' }) : '-'; },
        formatStatus(status) { return { active: 'Aktif', completed: 'Selesai', cancelled: 'Dibatalkan', deleted: 'Dihapus' }[status] || status; },
        getStatusBadgeClass(status) { return { active: 'bg-primary', completed: 'bg-success', cancelled: 'bg-danger', deleted: 'bg-secondary' }[status] || 'bg-light text-dark'; },
        showToast(msg) {
            const el = document.getElementById('toastMessage');
            if(el) el.textContent = msg;
            const toastEl = document.getElementById('liveToast');
            if(toastEl) { const toast = new bootstrap.Toast(toastEl); toast.show(); }
        },
        previewImage(event, previewId) {
            const file = event.target.files[0];
            const preview = document.getElementById(previewId);
            if (file && preview) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    preview.innerHTML = `<img src="${e.target.result}" class="w-100 rounded-4 shadow-sm" style="object-fit: cover; max-height: 180px;">`;
                };
                reader.readAsDataURL(file);
            } else if (preview) {
                preview.innerHTML = '';
            }
        }
    },
    mounted() {
        const modalIds = { jetski: 'jetSkiModal', rental: 'rentalModal', gallery: 'galleryModal', viewer: 'imageViewerModal', confirm: 'confirmModal' };
        for (const [key, id] of Object.entries(modalIds)) {
            const el = document.getElementById(id);
            if(el) this.bsModals[key] = new bootstrap.Modal(el);
        }
        const yearSelect = document.getElementById('incomeYear');
        if(yearSelect) {
            const curr = new Date().getFullYear();
            for(let y = curr; y >= curr-5; y--) {
                const opt = document.createElement('option');
                opt.value = y; opt.textContent = y;
                yearSelect.appendChild(opt);
            }
        }
        document.querySelectorAll('.admin-nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                document.querySelectorAll('.admin-nav-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
                btn.classList.add('active');
                const target = document.getElementById(`${tab}-tab`);
                if(target) target.classList.add('active');
            });
        });
        const jsForm = document.getElementById('jetSkiForm');
        if(jsForm) jsForm.addEventListener('submit', (e) => { e.preventDefault(); this.saveJetSki(); });
        const rtForm = document.getElementById('rentalForm');
        if(rtForm) rtForm.addEventListener('submit', (e) => { e.preventDefault(); this.saveRental(); });
        const glForm = document.getElementById('galleryForm');
        if(glForm) glForm.addEventListener('submit', (e) => { e.preventDefault(); this.saveGallery(); });
        this.loadAllData();
    }
});

app.mount('#adminApp');
