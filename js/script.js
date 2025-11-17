/* ========================================
   Wisata Sulawesi - Main JavaScript
   ======================================== */

// ========== DATA DESTINASI WISATA ==========
const destinations = {
    utara: [
        { name: "Taman Nasional Bunaken", description: "Surga bawah laut dengan keanekaragaman hayati laut yang menakjubkan.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.8, visitors: 150000 },
        { name: "Pulau Siladen", description: "Pulau kecil dengan pantai berpasir putih dan air laut yang jernih.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.6, visitors: 75000 },
        { name: "Danau Tondano", description: "Danau terluas di Sulawesi Utara dengan pemandangan pegunungan yang indah.", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&h=300&fit=crop", rating: 4.5, visitors: 90000 },
        { name: "Bukit Kasih Kanonang", description: "Monumen toleransi beragama dengan lima tempat ibadah berbeda agama.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.4, visitors: 60000 },
        { name: "Pantai Likupang", description: "Destinasi super prioritas dengan pasir putih dan air laut biru jernih.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.7, visitors: 120000 }
    ],
    tengah: [
        { name: "Kepulauan Togean", description: "Kepulauan eksotis dengan pantai yang masih alami dan kehidupan laut yang kaya.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.9, visitors: 85000 },
        { name: "Taman Nasional Lore Lindu", description: "Taman nasional dengan megalitikum purba dan keanekaragaman hayati tinggi.", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop", rating: 4.6, visitors: 50000 },
        { name: "Pantai Tanjung Karang", description: "Pantai dengan pasir putih dan batu karang yang indah.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.5, visitors: 70000 },
        { name: "Lembah Bada", description: "Lembah dengan patung-patung megalitik berusia ribuan tahun.", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&h=300&fit=crop", rating: 4.7, visitors: 40000 },
        { name: "Danau Poso", description: "Danau terdalam ketiga di Indonesia dengan air yang jernih.", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&h=300&fit=crop", rating: 4.6, visitors: 65000 }
    ],
    selatan: [
        { name: "Tana Toraja", description: "Destinasi budaya dengan upacara pemakaman unik dan tongkonan tradisional.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.9, visitors: 200000 },
        { name: "Pantai Losari", description: "Ikon Kota Makassar dengan sunset yang indah.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.5, visitors: 180000 },
        { name: "Taman Nasional Bantimurung", description: "Taman nasional dengan air terjun spektakuler dan kupu-kupu langka.", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop", rating: 4.7, visitors: 140000 },
        { name: "Pulau Samalona", description: "Pulau kecil dengan pantai berpasir putih dan terumbu karang indah.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.6, visitors: 95000 },
        { name: "Malino Highland", description: "Kawasan pegunungan sejuk dengan perkebunan teh dan air terjun.", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&h=300&fit=crop", rating: 4.5, visitors: 110000 }
    ],
    tenggara: [
        { name: "Taman Nasional Wakatobi", description: "Surga diving dengan keanekaragaman terumbu karang tertinggi di dunia.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.9, visitors: 100000 },
        { name: "Pulau Hoga", description: "Pulau kecil dengan pantai indah dan kehidupan laut yang kaya.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.7, visitors: 55000 },
        { name: "Benteng Keraton Buton", description: "Benteng terluas di dunia dengan pemandangan kota Baubau.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.6, visitors: 70000 },
        { name: "Danau Napabale", description: "Danau dengan air berwarna hijau tosca yang indah.", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&h=300&fit=crop", rating: 4.5, visitors: 45000 },
        { name: "Pantai Nirwana", description: "Pantai tersembunyi dengan pasir putih dan air laut jernih.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.6, visitors: 60000 }
    ],
    barat: [
        { name: "Pantai Palippis", description: "Pantai dengan pasir putih halus dan pemandangan sunset spektakuler.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.6, visitors: 50000 },
        { name: "Air Terjun Tamasapi", description: "Air terjun bertingkat dengan kolam alami yang jernih.", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop", rating: 4.5, visitors: 35000 },
        { name: "Pantai Dato", description: "Pantai dengan ombak yang cocok untuk berselancar.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.4, visitors: 40000 },
        { name: "Gunung Bambapuang", description: "Gunung dengan pemandangan 360 derajat yang menakjubkan.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.7, visitors: 30000 },
        { name: "Pantai Manakarra", description: "Pantai ikonik Mamuju dengan jembatan panjang di atas laut.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.6, visitors: 55000 }
    ],
    gorontalo: [
        { name: "Taman Laut Olele", description: "Destinasi diving dan snorkeling dengan terumbu karang yang masih alami.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.8, visitors: 65000 },
        { name: "Benteng Otanaha", description: "Benteng bersejarah di atas bukit dengan pemandangan Danau Limboto.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.5, visitors: 45000 },
        { name: "Danau Limboto", description: "Danau dengan keindahan alam dan keanekaragaman hayati.", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&h=300&fit=crop", rating: 4.4, visitors: 50000 },
        { name: "Pantai Botutonuo", description: "Pantai dengan ombak yang cocok untuk berselancar.", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: 4.6, visitors: 40000 },
        { name: "Pulau Saronde", description: "Pulau kecil dengan pantai berpasir putih dan air laut biru jernih.", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop", rating: 4.7, visitors: 55000 }
    ]
};

// ========== GLOBAL VARIABLES ==========
window.sessionData = {};
let isLoggedIn = false;
let currentUser = null;
let currentChart = null;

// ========== HELPER FUNCTIONS ==========

/**
 * Get region full name
 * @param {string} region - Region code
 * @returns {string} Full region name
 */
function getRegionName(region) {
    const names = {
        utara: 'Sulawesi Utara',
        tengah: 'Sulawesi Tengah',
        selatan: 'Sulawesi Selatan',
        tenggara: 'Sulawesi Tenggara',
        barat: 'Sulawesi Barat',
        gorontalo: 'Gorontalo'
    };
    return names[region] || region;
}

// ========== NAVIGATION FUNCTIONS ==========

/**
 * Show specific page
 * @param {string} pageName - Name of the page to show
 */
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(pageName + 'Page');
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Initialize page specific content
    if (pageName === 'home') {
        setTimeout(initHomeCharts, 100);
    } else if (pageName === 'about') {
        setTimeout(initAboutChart, 100);
    } else if (pageName === 'profile') {
        initProfilePage();
    }
}

/**
 * Select region and navigate to destinations
 * @param {string} region - Region code
 */
function selectRegion(region) {
    showPage('destinations');
    setTimeout(() => {
        const regionSelect = document.getElementById('regionSelect');
        if (regionSelect) {
            regionSelect.value = region;
            loadDestinations(region);
        }
    }, 100);
}

// ========== CHART FUNCTIONS ==========

/**
 * Initialize home page charts
 */
function initHomeCharts() {
    // Bar Chart - Visitors per Region
    const visitorCtx = document.getElementById('visitorsChart');
    if (visitorCtx) {
        const regions = Object.keys(destinations);
        const visitorData = regions.map(region => {
            return destinations[region].reduce((sum, dest) => sum + dest.visitors, 0);
        });

        new Chart(visitorCtx, {
            type: 'bar',
            data: {
                labels: regions.map(r => getRegionName(r)),
                datasets: [{
                    label: 'Jumlah Pengunjung',
                    data: visitorData,
                    backgroundColor: [
                        'rgba(13, 110, 253, 0.7)',
                        'rgba(25, 135, 84, 0.7)',
                        'rgba(220, 53, 69, 0.7)',
                        'rgba(255, 193, 7, 0.7)',
                        'rgba(13, 202, 240, 0.7)',
                        'rgba(108, 117, 125, 0.7)'
                    ],
                    borderColor: [
                        'rgb(13, 110, 253)',
                        'rgb(25, 135, 84)',
                        'rgb(220, 53, 69)',
                        'rgb(255, 193, 7)',
                        'rgb(13, 202, 240)',
                        'rgb(108, 117, 125)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    title: {
                        display: true,
                        text: 'Jumlah Pengunjung per Wilayah (Tahun 2025)'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString('id-ID');
                            }
                        }
                    }
                }
            }
        });
    }

    // Line Chart - Average Rating
    const ratingCtx = document.getElementById('ratingChart');
    if (ratingCtx) {
        const regions = Object.keys(destinations);
        const ratingData = regions.map(region => {
            const totalRating = destinations[region].reduce((sum, dest) => sum + dest.rating, 0);
            return (totalRating / destinations[region].length).toFixed(1);
        });

        new Chart(ratingCtx, {
            type: 'line',
            data: {
                labels: regions.map(r => getRegionName(r)),
                datasets: [{
                    label: 'Rating Rata-rata',
                    data: ratingData,
                    borderColor: 'rgb(13, 110, 253)',
                    backgroundColor: 'rgba(13, 110, 253, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true },
                    title: {
                        display: true,
                        text: 'Rating Rata-rata Destinasi per Wilayah'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 1.0,
                        max: 5.0,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }
}

/**
 * Initialize about page chart
 */
function initAboutChart() {
    const distCtx = document.getElementById('destinationDistChart');
    if (distCtx) {
        const regions = Object.keys(destinations);
        const destCounts = regions.map(region => destinations[region].length);

        new Chart(distCtx, {
            type: 'doughnut',
            data: {
                labels: regions.map(r => getRegionName(r)),
                datasets: [{
                    data: destCounts,
                    backgroundColor: [
                        'rgba(13, 110, 253, 0.8)',
                        'rgba(25, 135, 84, 0.8)',
                        'rgba(220, 53, 69, 0.8)',
                        'rgba(255, 193, 7, 0.8)',
                        'rgba(13, 202, 240, 0.8)',
                        'rgba(108, 117, 125, 0.8)'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' },
                    title: {
                        display: true,
                        text: 'Distribusi Destinasi per Wilayah'
                    }
                }
            }
        });
    }
}

// ========== DESTINATIONS FUNCTIONS ==========

/**
 * Load destinations for selected region
 * @param {string} region - Region code
 */
function loadDestinations(region) {
    if (!region) {
        document.getElementById('destinationsList').innerHTML = '';
        document.getElementById('regionChartContainer').innerHTML = '';
        return;
    }

    const regionDests = destinations[region];
    let html = `
        <div class="col-12 mb-4">
            <h3 class="text-center">5 Destinasi Wisata Terbaik di ${getRegionName(region)}</h3>
            <p class="text-center text-muted">Jelajahi keindahan dan keunikan setiap destinasi</p>
        </div>
    `;

    regionDests.forEach((dest, index) => {
        html += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card destination-card shadow-sm h-100">
                    <img src="${dest.image}" class="card-img-top destination-img" alt="${dest.name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${dest.name}</h5>
                        <p class="card-text flex-grow-1">${dest.description}</p>
                        <div class="mt-auto">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="badge bg-primary">Top ${index + 1}</span>
                                <span class="text-warning">
                                    <i class="fas fa-star"></i> ${dest.rating}
                                </span>
                            </div>
                            <div class="d-flex justify-content-between align-items-center">
                                <small class="text-muted">
                                    <i class="fas fa-users"></i> ${dest.visitors.toLocaleString('id-ID')} pengunjung
                                </small>
                                <small class="text-muted">
                                    <i class="fas fa-map-marker-alt"></i> ${getRegionName(region)}
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    document.getElementById('destinationsList').innerHTML = html;

    // Render Radar Chart
    renderRegionChart(regionDests, region);
}

/**
 * Render radar chart for region
 * @param {Array} dests - Array of destinations
 * @param {string} region - Region code
 */
function renderRegionChart(dests, region) {
    // Destroy previous chart if exists
    if (currentChart) {
        currentChart.destroy();
    }

    document.getElementById('regionChartContainer').innerHTML = `
        <div class="card shadow-sm mb-4">
            <div class="card-body">
                <h5 class="card-title">Statistik ${getRegionName(region)}</h5>
                <div class="chart-container">
                    <canvas id="regionStatsChart"></canvas>
                </div>
            </div>
        </div>
    `;

    const ctx = document.getElementById('regionStatsChart');
    if (ctx) {
        currentChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: dests.map(d => d.name),
                datasets: [{
                    label: 'Rating',
                    data: dests.map(d => d.rating),
                    backgroundColor: 'rgba(13, 110, 253, 0.2)',
                    borderColor: 'rgb(13, 110, 253)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgb(13, 110, 253)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(13, 110, 253)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true, position: 'top' },
                    title: {
                        display: true,
                        text: 'Perbandingan Rating Destinasi'
                    }
                },
                scales: {
                    r: {
                        beginAtZero: false,
                        min: 1.0,
                        max: 5.0,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }
}

// ========== AUTHENTICATION FUNCTIONS ==========

/**
 * Handle login form submission
 * @param {Event} event - Form submit event
 * @returns {boolean} false to prevent default form submission
 */
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Email dan password harus diisi!');
        return false;
    }

    isLoggedIn = true;
    currentUser = {
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        email: email,
        joinDate: new Date().toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        favoriteDestinations: []
    };

    window.sessionData.user = currentUser;

    // Update UI
    document.getElementById('loginNav').style.display = 'none';
    document.getElementById('logoutNav').style.display = 'block';
    document.getElementById('profileNav').style.display = 'block';

    alert('Login berhasil! Selamat datang di Wisata Sulawesi.');
    showPage('home');
    
    return false;
}

/**
 * Handle logout
 */
function handleLogout() {
    isLoggedIn = false;
    currentUser = null;
    delete window.sessionData.user;

    // Update UI
    document.getElementById('loginNav').style.display = 'block';
    document.getElementById('logoutNav').style.display = 'none';
    document.getElementById('profileNav').style.display = 'none';

    alert('Anda telah logout.');
    showPage('home');
}

/**
 * Initialize profile page
 */
function initProfilePage() {
    if (!isLoggedIn || !currentUser) {
        alert('Silakan login terlebih dahulu!');
        showPage('login');
        return;
    }

    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('joinDate').textContent = currentUser.joinDate;
    document.getElementById('favCount').textContent = currentUser.favoriteDestinations.length;

    const avatarImg = document.getElementById('profileAvatar');
    avatarImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&size=150&background=0d6efd&color=fff`;
}

// ========== CONTACT FORM ==========

/**
 * Handle contact form submission
 * @param {Event} event - Form submit event
 * @returns {boolean} false to prevent default form submission
 */
function handleContactForm(event) {
    event.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.');
    event.target.reset();
    return false;
}

// ========== INITIALIZATION ==========

/**
 * Initialize application on page load
 */
window.addEventListener('DOMContentLoaded', function() {
    console.log('Wisata Sulawesi - Application Initialized');
    showPage('home');
});

// ========== ERROR HANDLING ==========

window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});