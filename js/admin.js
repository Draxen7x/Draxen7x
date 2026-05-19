// SVPX Admin Panel JavaScript

// Authentication Check
(function() {
    if (window.location.pathname.includes('dashboard.html')) {
        if (sessionStorage.getItem('admin_authenticated') !== 'true') {
            window.location.href = 'login.html';
        }
    }
})();

// Logout Function
function logout() {
    sessionStorage.removeItem('admin_authenticated');
    Notifications.show('Logged out successfully', 'info');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Section Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.style.display = 'none';
    });

    // Remove active class from all sidebar links
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.style.display = 'block';
    }

    // Add active class to clicked link
    event.target.classList.add('active');

    // Refresh data when showing mods section
    if (sectionName === 'mods') {
        renderModsTable();
    } else if (sectionName === 'dashboard') {
        updateDashboard();
    } else if (sectionName === 'stats') {
        loadStatsForm();
    } else if (sectionName === 'settings') {
        loadSettings();
    }
}

// Update Dashboard Stats
function updateDashboard() {
    const mods = DataStore.get('mods') || [];
    const stats = DataStore.get('stats') || {};

    document.getElementById('dash-mods').textContent = mods.length;
    document.getElementById('dash-downloads').textContent = (stats.downloads || 0).toLocaleString();
    document.getElementById('dash-users').textContent = (stats.users || 0).toLocaleString();
}

// Render Mods Table
function renderModsTable() {
    const mods = DataStore.get('mods') || [];
    const tbody = document.getElementById('mods-table-body');

    tbody.innerHTML = mods.map(mod => `
        <tr>
            <td>${mod.id}</td>
            <td>${mod.title}</td>
            <td>${mod.category.toUpperCase()}</td>
            <td>${mod.premium ? '<span style="color: #ffd700;">YES</span>' : 'NO'}</td>
            <td>${mod.downloads.toLocaleString()}</td>
            <td>
                <button class="action-btn" onclick="editMod(${mod.id})">EDIT</button>
                <button class="action-btn delete" onclick="deleteMod(${mod.id})">DELETE</button>
            </td>
        </tr>
    `).join('');
}

// Add New Mod
document.addEventListener('DOMContentLoaded', function() {
    // Image upload handling
    window.uploadedImages = [];

    window.handleImageUpload = function(event) {
        const files = event.target.files;
        const previewContainer = document.getElementById('image-preview-container');
        
        if (files.length + uploadedImages.length > 10) {
            Notifications.show('Maximum 10 images allowed per mod', 'error');
            return;
        }

        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(e) {
                uploadedImages.push(e.target.result);
                
                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'image-preview';
                previewContainer.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
    };

    // Add mod form submission
    const addModForm = document.getElementById('add-mod-form');
    if (addModForm) {
        addModForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const mods = DataStore.get('mods') || [];
            const newId = mods.length > 0 ? Math.max(...mods.map(m => m.id)) + 1 : 1;

            const newMod = {
                id: newId,
                title: document.getElementById('mod-title').value,
                category: document.getElementById('mod-category').value,
                description: document.getElementById('mod-description').value,
                downloadUrl: document.getElementById('mod-download-url').value || '#',
                premium: document.getElementById('mod-premium').checked,
                images: [...uploadedImages],
                downloads: 0
            };

            mods.push(newMod);
            DataStore.set('mods', mods);

            // Update stats
            const stats = DataStore.get('stats') || {};
            stats.tools = mods.length;
            DataStore.set('stats', stats);

            Notifications.show('Mod added successfully!', 'success');
            
            // Reset form
            this.reset();
            uploadedImages = [];
            document.getElementById('image-preview-container').innerHTML = '';

            // Redirect to mods management
            setTimeout(() => {
                showSection('mods');
                document.querySelector('[onclick="showSection(\'mods\')"]').classList.add('active');
            }, 1000);
        });
    }

    // Update stats form
    const updateStatsForm = document.getElementById('update-stats-form');
    if (updateStatsForm) {
        updateStatsForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const stats = {
                downloads: parseInt(document.getElementById('stat-downloads-input').value) || 0,
                users: parseInt(document.getElementById('stat-users-input').value) || 0,
                tools: parseInt(document.getElementById('stat-tools-input').value) || 0
            };

            DataStore.set('stats', stats);
            Notifications.show('Statistics updated!', 'success');
        });
    }

    // Settings form
    const settingsForm = document.getElementById('settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const settings = {
                siteTitle: document.getElementById('setting-title').value,
                logoText: document.getElementById('setting-logo').value,
                discordLink: document.getElementById('setting-discord').value
            };

            const newPassword = document.getElementById('setting-password').value;
            if (newPassword) {
                localStorage.setItem('admin_password', newPassword);
            }

            DataStore.set('settings', settings);
            Notifications.show('Settings saved!', 'success');
        });
    }

    // Initialize dashboard
    updateDashboard();
});

// Edit Mod
window.editMod = function(modId) {
    const mods = DataStore.get('mods') || [];
    const mod = mods.find(m => m.id === modId);

    if (!mod) return;

    // Switch to add-mod section and populate form
    showSection('add-mod');
    document.querySelector('[onclick="showSection(\'add-mod\')"]').classList.add('active');

    document.getElementById('mod-title').value = mod.title;
    document.getElementById('mod-category').value = mod.category;
    document.getElementById('mod-description').value = mod.description;
    document.getElementById('mod-download-url').value = mod.downloadUrl || '';
    document.getElementById('mod-premium').checked = mod.premium;

    // Load existing images
    uploadedImages = [...(mod.images || [])];
    const previewContainer = document.getElementById('image-preview-container');
    previewContainer.innerHTML = '';
    
    mod.images?.forEach(imgSrc => {
        const img = document.createElement('img');
        img.src = imgSrc;
        img.className = 'image-preview';
        previewContainer.appendChild(img);
    });

    // Change form behavior to update instead of add
    const form = document.getElementById('add-mod-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'UPDATE MOD';

    form.onsubmit = function(e) {
        e.preventDefault();

        mod.title = document.getElementById('mod-title').value;
        mod.category = document.getElementById('mod-category').value;
        mod.description = document.getElementById('mod-description').value;
        mod.downloadUrl = document.getElementById('mod-download-url').value || '#';
        mod.premium = document.getElementById('mod-premium').checked;
        mod.images = [...uploadedImages];

        DataStore.set('mods', mods);
        Notifications.show('Mod updated successfully!', 'success');

        // Reset form handler
        form.onsubmit = null;
        submitBtn.textContent = originalText;
        uploadedImages = [];
        document.getElementById('image-preview-container').innerHTML = '';
        this.reset();

        setTimeout(() => {
            showSection('mods');
        }, 1000);
    };

    Notifications.show('Editing mod. Click UPDATE when done.', 'info');
};

// Delete Mod
window.deleteMod = function(modId) {
    if (!confirm('Are you sure you want to delete this mod? This action cannot be undone.')) {
        return;
    }

    const mods = DataStore.get('mods') || [];
    const filteredMods = mods.filter(m => m.id !== modId);
    DataStore.set('mods', filteredMods);

    // Update stats
    const stats = DataStore.get('stats') || {};
    stats.tools = filteredMods.length;
    DataStore.set('stats', stats);

    Notifications.show('Mod deleted successfully!', 'success');
    renderModsTable();
};

// Load Stats Form
window.loadStatsForm = function() {
    const stats = DataStore.get('stats') || {};
    document.getElementById('stat-downloads-input').value = stats.downloads || 0;
    document.getElementById('stat-users-input').value = stats.users || 0;
    document.getElementById('stat-tools-input').value = stats.tools || 0;
};

// Load Settings
window.loadSettings = function() {
    const settings = DataStore.get('settings') || {};
    document.getElementById('setting-title').value = settings.siteTitle || 'SVPX Community';
    document.getElementById('setting-logo').value = settings.logoText || 'SVPX';
    document.getElementById('setting-discord').value = settings.discordLink || 'https://discord.gg/svpx';
};

// Refresh Data
window.refreshData = function() {
    location.reload();
};
