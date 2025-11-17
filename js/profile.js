/* ========================================
   Wisata Sulawesi - Profile Module
   File: js/profile.js
   ======================================== */

// ========== PROFILE VARIABLES ==========
let userProfile = {
    name: '',
    email: '',
    joinDate: '',
    favoriteDestinations: [],
    visitedRegions: [],
    profilePicture: '',
    phone: '',
    bio: '',
    preferences: {
        newsletter: true,
        notifications: true
    }
};

// ========== PROFILE INITIALIZATION ==========

/**
 * Initialize profile page
 * Load user data and display on profile page
 */
function initProfilePage() {
    // Check if user is logged in
    if (!isLoggedIn || !currentUser) {
        alert('Silakan login terlebih dahulu!');
        showPage('login.html');
        return;
    }

    // Load user data
    loadUserProfile();
    
    // Display profile information
    displayProfileInfo();
    
    // Initialize profile charts
    initProfileCharts();
    
    // Load activity history
    loadActivityHistory();
}

/**
 * Load user profile data from session or create new
 */
function loadUserProfile() {
    if (currentUser) {
        // Merge current user data with profile structure
        userProfile = {
            name: currentUser.name || '',
            email: currentUser.email || '',
            joinDate: currentUser.joinDate || new Date().toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),
            favoriteDestinations: currentUser.favoriteDestinations || [],
            visitedRegions: currentUser.visitedRegions || [],
            profilePicture: currentUser.profilePicture || '',
            phone: currentUser.phone || '',
            bio: currentUser.bio || '',
            preferences: currentUser.preferences || {
                newsletter: true,
                notifications: true
            }
        };
        
        // Save to session
        if (window.sessionData) {
            window.sessionData.userProfile = userProfile;
        }
    }
}

/**
 * Display profile information on page
 */
function displayProfileInfo() {
    // Basic Info
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const joinDate = document.getElementById('joinDate');
    const favCount = document.getElementById('favCount');
    
    if (profileName) profileName.textContent = userProfile.name;
    if (profileEmail) profileEmail.textContent = userProfile.email;
    if (joinDate) joinDate.textContent = userProfile.joinDate;
    if (favCount) favCount.textContent = userProfile.favoriteDestinations.length;
    
    // Profile Avatar
    updateProfileAvatar();
    
    // Visited Regions Count
    const visitedRegionsEl = document.getElementById('visitedRegionsCount');
    if (visitedRegionsEl) {
        visitedRegionsEl.textContent = userProfile.visitedRegions.length;
    }
    
    // Profile Completion
    updateProfileCompletion();
}

/**
 * Update profile avatar image
 */
function updateProfileAvatar() {
    const avatarImg = document.getElementById('profileAvatar');
    if (avatarImg) {
        if (userProfile.profilePicture) {
            avatarImg.src = userProfile.profilePicture;
        } else {
            // Generate avatar from name
            const name = encodeURIComponent(userProfile.name || 'User');
            avatarImg.src = `https://ui-avatars.com/api/?name=${name}&size=150&background=0d6efd&color=fff&bold=true`;
        }
    }
}

/**
 * Update profile completion percentage
 */
function updateProfileCompletion() {
    let completion = 0;
    const fields = ['name', 'email', 'phone', 'bio'];
    const totalFields = fields.length + 2; // +2 for picture and preferences
    
    // Check basic fields
    fields.forEach(field => {
        if (userProfile[field] && userProfile[field].trim() !== '') {
            completion++;
        }
    });
    
    // Check profile picture
    if (userProfile.profilePicture) completion++;
    
    // Check if has favorite destinations
    if (userProfile.favoriteDestinations.length > 0) completion++;
    
    const percentage = Math.round((completion / totalFields) * 100);
    
    // Update progress bar
    const progressBar = document.getElementById('profileProgressBar');
    if (progressBar) {
        progressBar.style.width = percentage + '%';
        progressBar.textContent = percentage + '%';
    }
    
    const progressText = document.getElementById('profileProgressText');
    if (progressText) {
        progressText.textContent = percentage + '%';
    }
}

// ========== PROFILE EDITING ==========

/**
 * Show edit profile modal/form
 */
function editProfile() {
    // Create modal HTML
    const modalHTML = `
        <div class="modal fade" id="editProfileModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            <i class="fas fa-edit me-2"></i>Edit Profil
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="editProfileForm" onsubmit="return saveProfileChanges(event)">
                            <div class="mb-3">
                                <label class="form-label">
                                    <i class="fas fa-user me-2"></i>Nama Lengkap
                                </label>
                                <input type="text" class="form-control" id="editName" value="${userProfile.name}" required>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">
                                    <i class="fas fa-envelope me-2"></i>Email
                                </label>
                                <input type="email" class="form-control" id="editEmail" value="${userProfile.email}" required>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">
                                    <i class="fas fa-phone me-2"></i>Nomor Telepon
                                </label>
                                <input type="tel" class="form-control" id="editPhone" value="${userProfile.phone || ''}" placeholder="+62 812-3456-7890">
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">
                                    <i class="fas fa-info-circle me-2"></i>Bio
                                </label>
                                <textarea class="form-control" id="editBio" rows="3" placeholder="Ceritakan tentang diri Anda...">${userProfile.bio || ''}</textarea>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">
                                    <i class="fas fa-image me-2"></i>URL Foto Profil
                                </label>
                                <input type="url" class="form-control" id="editProfilePicture" value="${userProfile.profilePicture || ''}" placeholder="https://example.com/photo.jpg">
                                <small class="text-muted">Masukkan URL gambar profil Anda</small>
                            </div>
                            
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                                <button type="submit" class="btn btn-primary">
                                    <i class="fas fa-save me-2"></i>Simpan Perubahan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('editProfileModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('editProfileModal'));
    modal.show();
}

/**
 * Save profile changes from edit form
 * @param {Event} event - Form submit event
 * @returns {boolean}
 */
function saveProfileChanges(event) {
    event.preventDefault();
    
    // Get form values
    const newName = document.getElementById('editName').value;
    const newEmail = document.getElementById('editEmail').value;
    const newPhone = document.getElementById('editPhone').value;
    const newBio = document.getElementById('editBio').value;
    const newPicture = document.getElementById('editProfilePicture').value;
    
    // Update profile
    userProfile.name = newName;
    userProfile.email = newEmail;
    userProfile.phone = newPhone;
    userProfile.bio = newBio;
    userProfile.profilePicture = newPicture;
    
    // Update current user
    if (currentUser) {
        currentUser.name = newName;
        currentUser.email = newEmail;
        currentUser.phone = newPhone;
        currentUser.bio = newBio;
        currentUser.profilePicture = newPicture;
        
        // Update session
        if (window.sessionData) {
            window.sessionData.user = currentUser;
            window.sessionData.userProfile = userProfile;
        }
    }
    
    // Refresh display
    displayProfileInfo();
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editProfileModal'));
    modal.hide();
    
    // Show success message
    showNotification('success', 'Profil berhasil diperbarui!');
    
    return false;
}

// ========== FAVORITE DESTINATIONS ==========

/**
 * Add destination to favorites
 * @param {string} destinationName - Name of destination
 * @returns {boolean} Success status
 */
function addToFavorites(destinationName) {
    if (!isLoggedIn) {
        alert('Silakan login terlebih dahulu!');
        return false;
    }
    
    if (!userProfile.favoriteDestinations.includes(destinationName)) {
        userProfile.favoriteDestinations.push(destinationName);
        
        // Update current user
        if (currentUser) {
            currentUser.favoriteDestinations = userProfile.favoriteDestinations;
            if (window.sessionData) {
                window.sessionData.user = currentUser;
            }
        }
        
        showNotification('success', `${destinationName} ditambahkan ke favorit!`);
        
        // Update display if on profile page
        const favCount = document.getElementById('favCount');
        if (favCount) {
            favCount.textContent = userProfile.favoriteDestinations.length;
        }
        
        return true;
    }
    
    return false;
}

/**
 * Remove destination from favorites
 * @param {string} destinationName - Name of destination
 * @returns {boolean} Success status
 */
function removeFromFavorites(destinationName) {
    const index = userProfile.favoriteDestinations.indexOf(destinationName);
    
    if (index > -1) {
        userProfile.favoriteDestinations.splice(index, 1);
        
        // Update current user
        if (currentUser) {
            currentUser.favoriteDestinations = userProfile.favoriteDestinations;
            if (window.sessionData) {
                window.sessionData.user = currentUser;
            }
        }
        
        showNotification('info', `${destinationName} dihapus dari favorit!`);
        
        // Update display if on profile page
        const favCount = document.getElementById('favCount');
        if (favCount) {
            favCount.textContent = userProfile.favoriteDestinations.length;
        }
        
        return true;
    }
    
    return false;
}

/**
 * Check if destination is in favorites
 * @param {string} destinationName - Name of destination
 * @returns {boolean}
 */
function isFavorite(destinationName) {
    return userProfile.favoriteDestinations.includes(destinationName);
}

/**
 * Display favorite destinations list
 */
function displayFavoritesList() {
    const container = document.getElementById('favoritesList');
    if (!container) return;
    
    if (userProfile.favoriteDestinations.length === 0) {
        container.innerHTML = `
            <div class="text-center text-muted py-5">
                <i class="fas fa-heart fa-3x mb-3"></i>
                <p>Belum ada destinasi favorit</p>
                <button class="btn btn-primary" onclick="showPage('destinations')">
                    Jelajahi Destinasi
                </button>
            </div>
        `;
        return;
    }
    
    let html = '<div class="row g-3">';
    
    userProfile.favoriteDestinations.forEach(destName => {
        html += `
            <div class="col-md-6">
                <div class="card">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <i class="fas fa-map-marker-alt text-primary me-2"></i>
                            <strong>${destName}</strong>
                        </div>
                        <button class="btn btn-sm btn-outline-danger" onclick="removeFromFavorites('${destName}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// ========== VISITED REGIONS ==========

/**
 * Mark region as visited
 * @param {string} region - Region code
 */
function markRegionVisited(region) {
    if (!userProfile.visitedRegions.includes(region)) {
        userProfile.visitedRegions.push(region);
        
        if (currentUser) {
            currentUser.visitedRegions = userProfile.visitedRegions;
            if (window.sessionData) {
                window.sessionData.user = currentUser;
            }
        }
        
        showNotification('success', `${getRegionName(region)} ditandai sebagai sudah dikunjungi!`);
        
        // Update display
        const visitedCount = document.getElementById('visitedRegionsCount');
        if (visitedCount) {
            visitedCount.textContent = userProfile.visitedRegions.length;
        }
    }
}

// ========== PROFILE CHARTS ==========

/**
 * Initialize profile-specific charts
 */
function initProfileCharts() {
    // Activity Chart
    initActivityChart();
    
    // Favorites by Region Chart
    initFavoritesByRegionChart();
}

/**
 * Initialize activity chart (line chart showing user activity over time)
 */
function initActivityChart() {
    const ctx = document.getElementById('activityChart');
    if (!ctx) return;
    
    // Sample data - replace with real activity data
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];
    const activityData = [2, 5, 3, 8, 10, 12];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: 'Aktivitas',
                data: activityData,
                borderColor: 'rgb(13, 110, 253)',
                backgroundColor: 'rgba(13, 110, 253, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Aktivitas Bulanan'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { stepSize: 2 }
                }
            }
        }
    });
}

/**
 * Initialize favorites by region chart (pie chart)
 */
function initFavoritesByRegionChart() {
    const ctx = document.getElementById('favoritesByRegionChart');
    if (!ctx) return;
    
    // Count favorites by region
    const regionCounts = {};
    const allRegions = Object.keys(destinations);
    
    allRegions.forEach(region => {
        regionCounts[region] = 0;
    });
    
    userProfile.favoriteDestinations.forEach(destName => {
        // Find which region this destination belongs to
        for (let region in destinations) {
            const found = destinations[region].find(d => d.name === destName);
            if (found) {
                regionCounts[region]++;
                break;
            }
        }
    });
    
    const labels = allRegions.map(r => getRegionName(r));
    const data = allRegions.map(r => regionCounts[r]);
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    'rgba(13, 110, 253, 0.8)',
                    'rgba(25, 135, 84, 0.8)',
                    'rgba(220, 53, 69, 0.8)',
                    'rgba(255, 193, 7, 0.8)',
                    'rgba(13, 202, 240, 0.8)',
                    'rgba(108, 117, 125, 0.8)'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' },
                title: {
                    display: true,
                    text: 'Favorit per Wilayah'
                }
            }
        }
    });
}

// ========== ACTIVITY HISTORY ==========

/**
 * Load and display activity history
 */
function loadActivityHistory() {
    const container = document.getElementById('activityHistory');
    if (!container) return;
    
    // Sample activity data
    const activities = [
        { type: 'favorite', text: 'Menambahkan Taman Nasional Bunaken ke favorit', time: '2 jam yang lalu', icon: 'fa-heart', color: 'danger' },
        { type: 'visit', text: 'Mengunjungi halaman Sulawesi Utara', time: '5 jam yang lalu', icon: 'fa-map-marker-alt', color: 'primary' },
        { type: 'profile', text: 'Memperbarui profil', time: '1 hari yang lalu', icon: 'fa-user', color: 'success' },
        { type: 'login', text: 'Login ke akun', time: '2 hari yang lalu', icon: 'fa-sign-in-alt', color: 'info' }
    ];
    
    let html = '<div class="list-group">';
    
    activities.forEach(activity => {
        html += `
            <div class="list-group-item">
                <div class="d-flex align-items-center">
                    <div class="flex-shrink-0 me-3">
                        <div class="bg-${activity.color} bg-opacity-10 rounded-circle p-3">
                            <i class="fas ${activity.icon} fa-lg text-${activity.color}"></i>
                        </div>
                    </div>
                    <div class="flex-grow-1">
                        <p class="mb-0">${activity.text}</p>
                        <small class="text-muted">${activity.time}</small>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// ========== NOTIFICATIONS ==========

/**
 * Show notification toast
 * @param {string} type - Type of notification (success, error, info, warning)
 * @param {string} message - Notification message
 */
function showNotification(type, message) {
    const toastHTML = `
        <div class="toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : type === 'warning' ? 'warning' : 'info'} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'} me-2"></i>
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    // Create toast container if doesn't exist
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    // Add toast
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    
    // Show toast
    const toastElement = toastContainer.lastElementChild;
    const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
    toast.show();
    
    // Remove toast after hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

// ========== PREFERENCES ==========

/**
 * Update user preferences
 * @param {string} key - Preference key
 * @param {any} value - Preference value
 */
function updatePreference(key, value) {
    if (userProfile.preferences) {
        userProfile.preferences[key] = value;
        
        if (currentUser) {
            currentUser.preferences = userProfile.preferences;
            if (window.sessionData) {
                window.sessionData.user = currentUser;
            }
        }
        
        showNotification('success', 'Preferensi berhasil diperbarui!');
    }
}

// ========== EXPORT PROFILE DATA ==========

/**
 * Export profile data as JSON
 */
function exportProfileData() {
    const dataStr = JSON.stringify(userProfile, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `profile_${userProfile.name.replace(/\s+/g, '_')}_${new Date().getTime()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showNotification('success', 'Data profil berhasil diexport!');
}

/**
 * Delete account (with confirmation)
 */
function deleteAccount() {
    if (confirm('Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan!')) {
        if (confirm('Konfirmasi sekali lagi. Semua data Anda akan dihapus permanen!')) {
            // Clear all data
            userProfile = {};
            currentUser = null;
            isLoggedIn = false;
            
            if (window.sessionData) {
                delete window.sessionData.user;
                delete window.sessionData.userProfile;
            }
            
            // Update UI
            document.getElementById('loginNav').style.display = 'block';
            document.getElementById('logoutNav').style.display = 'none';
            document.getElementById('profileNav').style.display = 'none';
            
            alert('Akun Anda telah dihapus. Terima kasih telah menggunakan Wisata Sulawesi.');
            showPage('home');
        }
    }
}

// ========== INITIALIZATION ==========
console.log('Profile module loaded successfully');