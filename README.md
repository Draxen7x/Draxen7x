# SVPX Community - Hacker-Style Gaming Platform

A professional modding platform for GTA SA-MP, CLEO scripts, MoonLoader scripts, and safe development tools.

## 🚀 Features

### Public Pages
- **Home**: Animated hero section, stats cards, featured mods, Discord integration
- **Mods**: Browse mods with search & filter system (CLEO, MoonLoader, SA-MP, Python)
- **Premium**: Pricing tiers with premium/free badges
- **Community**: Discord embed section and community posts
- **Contact**: Frontend contact form with localStorage storage

### Admin Panel (`/admin/`)
- Secure login with session-based authentication
- Dashboard with statistics overview
- Mod management (Add, Edit, Delete)
- Image upload (max 10 per mod)
- Statistics management
- Site settings (title, logo, Discord link, admin password)

## 🎨 Design Features

- Cyberpunk hacker aesthetic
- Black + red neon theme
- Glowing UI elements
- Animated particle background
- Terminal-style loading screen
- Smooth animations and transitions
- Responsive mobile + desktop design
- Custom scrollbar styling

## 📁 File Structure

```
/workspace
├── index.html          # Home page
├── mods.html           # Mods browsing page
├── premium.html        # Premium pricing page
├── community.html      # Community/Discord page
├── contact.html        # Contact form page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── app.js          # Main application logic
│   └── admin.js        # Admin panel logic
├── admin/
│   ├── login.html      # Admin login page
│   └── dashboard.html  # Admin dashboard
└── README.md           # This file
```

## 🔐 Security

- Admin panel protected by password authentication
- Session-based auth (sessionStorage)
- Admin link hidden from public UI
- Default password: `admin123`

## 💾 Data Storage

All data is stored in localStorage (no database required):
- `mods` - Array of mod objects
- `stats` - Download/user/tool statistics
- `posts` - Community posts
- `settings` - Site configuration
- `contacts` - Contact form submissions
- `admin_password` - Admin password hash

## 🌐 Cloudflare Pages Compatible

- Pure HTML/CSS/JavaScript
- No server-side dependencies
- No database required
- Static site ready for deployment

## 🛠️ Usage

### Accessing Admin Panel
1. Navigate to `/admin/login.html`
2. Enter password (default: `admin123`)
3. Manage mods, stats, and settings

### Adding Mods
1. Go to Admin Dashboard → Add New Mod
2. Fill in title, category, description
3. Upload images (max 10)
4. Set premium status
5. Add download URL

### Categories
- CLEO Scripts
- MoonLoader Scripts
- SA-MP Tools
- Python Utilities (safe/dev tools only)

## 🎮 Default Sample Data

The platform comes pre-loaded with sample mods:
- Advanced CLEO Pack
- MoonLoader Ultimate
- SA-MP Tool Suite
- Python Dev Tools

## 📱 Responsive Design

- Mobile-first approach
- Flexible grid layouts
- Touch-friendly buttons
- Collapsible navigation on mobile

## 🔧 Customization

Edit `js/app.js` to modify:
- Default data initialization
- Particle system settings
- Notification behavior

Edit `css/style.css` to modify:
- Color scheme (CSS variables)
- Animations
- Layout spacing

## ⚡ Performance

- Lightweight code (~50KB total)
- No external dependencies
- Optimized animations using requestAnimationFrame
- Fast loading with terminal-style loader

## 📄 License

Free to use and modify for your gaming community.

---

**SVPX Community** - Elite Modding Platform