// SVPX Community - Main Application

// Data Store (localStorage based)
const DataStore = {
    get: (key, defaultValue = null) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    },
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    init: () => {
        // Initialize default data if not exists
        if (!DataStore.get('mods')) {
            DataStore.set('mods', [
                {
                    id: 1,
                    title: 'Advanced CLEO Pack',
                    category: 'cleo',
                    description: 'Essential CLEO scripts for enhanced gameplay experience with new features.',
                    downloads: 15420,
                    premium: false,
                    images: [],
                    downloadUrl: '#'
                },
                {
                    id: 2,
                    title: 'MoonLoader Ultimate',
                    category: 'moonloader',
                    description: 'Complete MoonLoader package with custom plugins and API support.',
                    downloads: 8930,
                    premium: true,
                    images: [],
                    downloadUrl: '#'
                },
                {
                    id: 3,
                    title: 'SA-MP Tool Suite',
                    category: 'samp',
                    description: 'Professional tools for SA-MP server development and management.',
                    downloads: 12500,
                    premium: false,
                    images: [],
                    downloadUrl: '#'
                },
                {
                    id: 4,
                    title: 'Python Dev Tools',
                    category: 'python',
                    description: 'Safe Python utilities for script automation and development.',
                    downloads: 6780,
                    premium: true,
                    images: [],
                    downloadUrl: '#'
                }
            ]);
        }

        if (!DataStore.get('stats')) {
            DataStore.set('stats', {
                downloads: 45630,
                users: 12450,
                tools: 156
            });
        }

        if (!DataStore.get('posts')) {
            DataStore.set('posts', [
                {
                    id: 1,
                    author: 'Admin',
                    content: 'Welcome to SVPX Community! New mods added weekly.',
                    date: new Date().toISOString()
                }
            ]);
        }

        if (!DataStore.get('settings')) {
            DataStore.set('settings', {
                siteTitle: 'SVPX Community',
                discordLink: 'https://discord.gg/svpx',
                logoText: 'SVPX'
            });
        }
    }
};

// Notification System
const Notifications = {
    show: (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
};

// Particle Background
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2
        };
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        if (this.particles.length < 100) {
            this.particles.push(this.createParticle());
        }

        this.particles.forEach((particle, index) => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0 || particle.x > this.canvas.width ||
                particle.y < 0 || particle.y > this.canvas.height) {
                this.particles.splice(index, 1);
            }

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 0, 60, ${particle.opacity})`;
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Loading Screen
const LoadingScreen = {
    hide: () => {
        const screen = document.getElementById('loading-screen');
        if (screen) {
            screen.style.opacity = '0';
            setTimeout(() => screen.remove(), 500);
        }
    }
};

// Mod Card Renderer
const ModRenderer = {
    render: (mods, containerId = 'mods-container') => {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = mods.map(mod => `
            <div class="mod-card" data-id="${mod.id}">
                ${mod.premium ? '<span class="premium-badge">PREMIUM</span>' : ''}
                ${mod.images && mod.images.length > 0 
                    ? `<img src="${mod.images[0]}" alt="${mod.title}" class="mod-image">`
                    : '<div class="mod-image" style="background: #222; display: flex; align-items: center; justify-content: center; color: #555;">No Preview</div>'
                }
                <div class="mod-content">
                    <span class="mod-category">${mod.category.toUpperCase()}</span>
                    <h3 class="mod-title">${mod.title}</h3>
                    <p class="mod-description">${mod.description}</p>
                    <div class="mod-footer">
                        <span class="mod-downloads">⬇ ${mod.downloads.toLocaleString()}</span>
                        <a href="${mod.downloadUrl || '#'}" class="download-btn" onclick="ModRenderer.trackDownload(${mod.id})">DOWNLOAD</a>
                    </div>
                </div>
            </div>
        `).join('');
    },

    trackDownload: (modId) => {
        const mods = DataStore.get('mods');
        const mod = mods.find(m => m.id === modId);
        if (mod) {
            mod.downloads++;
            DataStore.set('mods', mods);
            
            // Update stats
            const stats = DataStore.get('stats');
            stats.downloads++;
            DataStore.set('stats', stats);
            
            Notifications.show('Download started!', 'success');
        }
    }
};

// Search & Filter
const SearchFilter = {
    init: () => {
        const searchInput = document.getElementById('search-input');
        const categoryFilter = document.getElementById('category-filter');
        
        if (searchInput) {
            searchInput.addEventListener('input', () => SearchFilter.filter());
        }
        
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => SearchFilter.filter());
        }
    },

    filter: () => {
        const searchInput = document.getElementById('search-input');
        const categoryFilter = document.getElementById('category-filter');
        const searchTerm = searchInput?.value.toLowerCase() || '';
        const category = categoryFilter?.value || 'all';
        
        let mods = DataStore.get('mods') || [];
        
        if (searchTerm) {
            mods = mods.filter(mod => 
                mod.title.toLowerCase().includes(searchTerm) ||
                mod.description.toLowerCase().includes(searchTerm)
            );
        }
        
        if (category !== 'all') {
            mods = mods.filter(mod => mod.category === category);
        }
        
        ModRenderer.render(mods);
    }
};

// Stats Renderer
const StatsRenderer = {
    render: () => {
        const stats = DataStore.get('stats');
        if (!stats) return;

        const downloadEl = document.getElementById('stat-downloads');
        const usersEl = document.getElementById('stat-users');
        const toolsEl = document.getElementById('stat-tools');

        if (downloadEl) downloadEl.textContent = stats.downloads.toLocaleString();
        if (usersEl) usersEl.textContent = usersEl.dataset.count || stats.users.toLocaleString();
        if (toolsEl) toolsEl.textContent = stats.tools.toLocaleString();
    }
};

// Posts Renderer
const PostsRenderer = {
    render: () => {
        const container = document.getElementById('posts-container');
        if (!container) return;

        const posts = DataStore.get('posts') || [];
        
        container.innerHTML = posts.map(post => `
            <div class="post-card">
                <div class="post-author">@${post.author}</div>
                <div class="post-content">${post.content}</div>
                <div class="post-date">${new Date(post.date).toLocaleDateString()}</div>
            </div>
        `).join('');
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    DataStore.init();
    new ParticleSystem();
    
    setTimeout(() => {
        LoadingScreen.hide();
    }, 2000);

    // Render content based on page
    StatsRenderer.render();
    ModRenderer.render(DataStore.get('mods'));
    SearchFilter.init();
    PostsRenderer.render();

    // Update settings
    const settings = DataStore.get('settings');
    if (settings) {
        document.title = settings.siteTitle;
        const logoEl = document.querySelector('.logo');
        if (logoEl) logoEl.textContent = settings.logoText;
    }
});

// Export for admin panel
window.DataStore = DataStore;
window.Notifications = Notifications;
window.ModRenderer = ModRenderer;
