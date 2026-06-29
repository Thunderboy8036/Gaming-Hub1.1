// GameHub Application Orchestrator
// Connects UI events, router views, data rendering, search triggers, and auth widgets

window.GameHub = window.GameHub || {};

window.GameHub.App = (() => {
  let mainContent;
  let activeTheme = 'dark';
  let recentlyViewed = [];

  // DOM elements cache
  const elements = {
    searchInput: null,
    searchResults: null,
    searchClearBtn: null,
    downloadPanelBtn: null,
    downloadDrawer: null,
    downloadCloseBtn: null,
    downloadBadge: null,
    themeToggleBtn: null,
    profileTriggerBtn: null,
    profileDropdown: null,
    resetWalletBtn: null,
    logoutBtn: null,
    mobileMenuBtn: null,
    mobileCloseBtn: null,
    mobileDrawer: null,
    drawerOverlay: null,
    authModal: null,
    authCloseBtn: null,
    tabLogin: null,
    tabRegister: null,
    loginForm: null,
    registerForm: null,
    toast: null,
    toastMessage: null,
    footerSigninBtn: null,
    footerRefillBtn: null
  };

  // Toast System
  function showToast(message) {
    if (!elements.toast || !elements.toastMessage) return;
    elements.toastMessage.textContent = message;
    elements.toast.classList.remove('hidden');
    
    // Animate out after 4 seconds
    setTimeout(() => {
      elements.toast.classList.add('hidden');
    }, 4000);
  }

  // Helper: Get Game by ID
  function getGameById(id) {
    return window.GameHub.gamesData.find(g => g.id === id);
  }

  /* ==========================================
     1. Search bar engine
     ========================================== */
  function setupSearch() {
    elements.searchInput = document.getElementById('search-input');
    elements.searchResults = document.getElementById('search-results');
    elements.searchClearBtn = document.getElementById('search-clear-btn');

    if (!elements.searchInput || !elements.searchResults) return;

    elements.searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      if (!query) {
        elements.searchResults.classList.add('hidden');
        elements.searchClearBtn.classList.add('hidden');
        return;
      }

      elements.searchClearBtn.classList.remove('hidden');

      // Filter database
      const filtered = window.GameHub.gamesData.filter(game => {
        return game.title.toLowerCase().includes(query) || 
               game.genre.toLowerCase().includes(query) ||
               game.categories.some(c => c.toLowerCase().includes(query));
      });

      renderSearchResults(filtered);
    });

    elements.searchClearBtn.addEventListener('click', () => {
      elements.searchInput.value = '';
      elements.searchResults.classList.add('hidden');
      elements.searchClearBtn.classList.add('hidden');
      elements.searchInput.focus();
    });

    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container')) {
        elements.searchResults.classList.add('hidden');
      }
    });
  }

  function renderSearchResults(results) {
    if (!results.length) {
      elements.searchResults.innerHTML = `<div class="empty-search" style="padding: 12px; font-size: 13px; color: var(--text-secondary); text-align: center;">No matches found</div>`;
      elements.searchResults.classList.remove('hidden');
      return;
    }

    elements.searchResults.innerHTML = results.map(game => `
      <a href="#game/${game.id}" class="search-result-item clickable">
        <img src="${game.coverUrl}" alt="${game.title}" class="search-result-img">
        <div class="search-result-info">
          <span class="search-result-title">${game.title}</span>
          <span class="search-result-genre">${game.genre}</span>
          <span class="search-result-price">${game.isPaid ? `$${game.price}` : 'FREE'}</span>
        </div>
      </a>
    `).join('');
    
    elements.searchResults.classList.remove('hidden');
  }

  /* ==========================================
     2. Wallet & Auth widgets updater
     ========================================== */
  function updateAuthUI(user) {
    const headerUsername = document.getElementById('header-username');
    const headerAvatar = document.getElementById('header-avatar');
    const dropdownUsername = document.getElementById('dropdown-username');
    const dropdownLevel = document.getElementById('dropdown-level');
    const dropdownXpBar = document.getElementById('dropdown-xp-bar');
    const dropdownXpText = document.getElementById('dropdown-xp-text');
    const dropdownWallet = document.getElementById('dropdown-wallet');

    if (user.isLoggedIn) {
      if (headerUsername) headerUsername.textContent = user.username;
      if (headerAvatar) headerAvatar.src = user.avatar;
      if (dropdownUsername) dropdownUsername.textContent = user.username;
      if (dropdownLevel) dropdownLevel.textContent = `LVL ${user.level}`;
      if (dropdownWallet) dropdownWallet.textContent = `$${user.walletBalance.toFixed(2)}`;

      // XP calculation: 100 XP per level
      const currentLevelXP = user.xp % 100;
      if (dropdownXpBar) dropdownXpBar.style.width = `${currentLevelXP}%`;
      if (dropdownXpText) dropdownXpText.textContent = `${currentLevelXP} / 100 XP`;
      
      if (elements.logoutBtn) elements.logoutBtn.classList.remove('hidden');
    } else {
      if (headerUsername) headerUsername.textContent = 'Sign In';
      if (headerAvatar) headerAvatar.src = 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=100&auto=format&fit=crop';
      if (dropdownUsername) dropdownUsername.textContent = 'Guest Warrior';
      if (dropdownLevel) dropdownLevel.textContent = 'LVL 1';
      if (dropdownXpBar) dropdownXpBar.style.width = '0%';
      if (dropdownXpText) dropdownXpText.textContent = '0 / 100 XP';
      if (dropdownWallet) dropdownWallet.textContent = '$150.00';
      
      if (elements.logoutBtn) elements.logoutBtn.classList.add('hidden');
    }
  }

  function setupAuthEvents() {
    elements.profileTriggerBtn = document.getElementById('profile-trigger-btn');
    elements.profileDropdown = document.getElementById('profile-dropdown');
    elements.resetWalletBtn = document.getElementById('reset-wallet-btn');
    elements.logoutBtn = document.getElementById('logout-btn');
    
    // Modals
    elements.authModal = document.getElementById('auth-modal');
    elements.authCloseBtn = document.getElementById('auth-close-btn');
    elements.tabLogin = document.getElementById('tab-login');
    elements.tabRegister = document.getElementById('tab-register');
    elements.loginForm = document.getElementById('login-form');
    elements.registerForm = document.getElementById('register-form');
    elements.authModalBackdrop = document.getElementById('auth-modal-backdrop');
    elements.footerSigninBtn = document.getElementById('footer-signin-btn');
    elements.footerRefillBtn = document.getElementById('footer-refill-btn');

    // Toggle Dropdown
    if (elements.profileTriggerBtn && elements.profileDropdown) {
      elements.profileTriggerBtn.addEventListener('click', (e) => {
        const user = window.GameHub.Auth.getUser();
        if (!user.isLoggedIn) {
          openAuthModal();
        } else {
          elements.profileDropdown.classList.toggle('hidden');
        }
        e.stopPropagation();
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('#user-profile-menu')) {
          elements.profileDropdown.classList.add('hidden');
        }
      });
    }

    // Reset Wallet Credits
    if (elements.resetWalletBtn) {
      elements.resetWalletBtn.addEventListener('click', () => {
        window.GameHub.Auth.refundWallet(50.00);
        showToast('💵 $50.00 claimed! Wallet balance increased.');
      });
    }

    // Logout
    if (elements.logoutBtn) {
      elements.logoutBtn.addEventListener('click', () => {
        window.GameHub.Auth.logout();
        elements.profileDropdown.classList.add('hidden');
        showToast('Logged out of session.');
        window.location.reload(); // Quick refresh to sync all views
      });
    }

    // Modal Tabs
    if (elements.tabLogin && elements.tabRegister) {
      elements.tabLogin.addEventListener('click', () => {
        elements.tabLogin.classList.add('active');
        elements.tabRegister.classList.remove('active');
        elements.loginForm.classList.remove('hidden');
        elements.registerForm.classList.add('hidden');
      });

      elements.tabRegister.addEventListener('click', () => {
        elements.tabRegister.classList.add('active');
        elements.tabLogin.classList.remove('active');
        elements.registerForm.classList.remove('hidden');
        elements.loginForm.classList.add('hidden');
      });
    }

    // Form Submissions
    if (elements.loginForm) {
      elements.loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const res = window.GameHub.Auth.login(username);
        if (res.success) {
          closeAuthModal();
          showToast(`Welcome, ${username}! Wallet balance synced.`);
        }
      });
    }

    if (elements.registerForm) {
      elements.registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('register-username').value;
        const email = document.getElementById('register-email').value;
        const res = window.GameHub.Auth.register(username, email);
        if (res.success) {
          closeAuthModal();
          showToast(`Welcome Recruit ${username}! Wallet credit granted.`);
        }
      });
    }

    // Close Modals
    if (elements.authCloseBtn) elements.authCloseBtn.addEventListener('click', closeAuthModal);
    if (elements.authModalBackdrop) elements.authModalBackdrop.addEventListener('click', closeAuthModal);

    if (elements.footerSigninBtn) {
      elements.footerSigninBtn.addEventListener('click', () => {
        const user = window.GameHub.Auth.getUser();
        if (!user.isLoggedIn) openAuthModal();
        else showToast('You are already logged in.');
      });
    }

    if (elements.footerRefillBtn) {
      elements.footerRefillBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const user = window.GameHub.Auth.getUser();
        if (user.isLoggedIn) {
          window.GameHub.Auth.refundWallet(100.00);
          showToast('💰 Gamer balance refilled with $100.00!');
        } else {
          openAuthModal();
        }
      });
    }
  }

  function openAuthModal() {
    if (elements.authModal) elements.authModal.classList.remove('hidden');
  }

  function closeAuthModal() {
    if (elements.authModal) {
      elements.authModal.classList.add('hidden');
      // Reset inputs
      elements.loginForm.reset();
      elements.registerForm.reset();
    }
  }

  /* ==========================================
     3. Download manager widgets updater
     ========================================== */
  function updateDownloadsUI(list) {
    elements.downloadBadge = document.getElementById('downloads-badge');
    const container = document.getElementById('download-manager-body');
    if (!container) return;

    const activeDownloads = list.filter(d => d.status === 'downloading');
    if (activeDownloads.length > 0) {
      elements.downloadBadge.textContent = activeDownloads.length;
      elements.downloadBadge.classList.remove('hidden');
    } else {
      elements.downloadBadge.classList.add('hidden');
    }

    if (!list.length) {
      container.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" width="60" height="60" class="empty-icon"><path fill="currentColor" d="M5 20h14v-2H5v2zm7-18L5.33 8.67h4V14h5.33V8.67h4L12 2z"/></svg>
          <p>No active downloads</p>
          <span>When you download or purchase a game, the installer progress will appear here.</span>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(item => `
      <div class="download-item-card">
        <img src="${item.coverUrl}" alt="${item.title}" class="download-item-img">
        <div class="download-item-details">
          <span class="download-item-title">${item.title}</span>
          <div class="progress-container">
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" style="width: ${item.progress}%"></div>
            </div>
            <div class="progress-stats">
              <span>${item.progress}% (${item.downloadedGB.toFixed(1)} / ${item.totalSizeGB} GB)</span>
              <span>${item.speed}</span>
            </div>
          </div>
          <div class="download-controls">
            ${item.status === 'downloading' ? `
              <button class="ctrl-btn clickable" onclick="window.GameHub.Downloads.pauseDownload('${item.gameId}')" title="Pause">
                <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              </button>
            ` : ''}
            ${item.status === 'paused' ? `
              <button class="ctrl-btn clickable" onclick="window.GameHub.Downloads.resumeDownload('${item.gameId}')" title="Resume">
                <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
              </button>
            ` : ''}
            <button class="ctrl-btn cancel clickable" onclick="window.GameHub.Downloads.removeDownload('${item.gameId}')" title="Cancel">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function setupDownloadPanelEvents() {
    elements.downloadPanelBtn = document.getElementById('download-panel-btn');
    elements.downloadDrawer = document.getElementById('download-drawer');
    elements.downloadCloseBtn = document.getElementById('download-close-btn');

    if (elements.downloadPanelBtn && elements.downloadDrawer) {
      elements.downloadPanelBtn.addEventListener('click', (e) => {
        elements.downloadDrawer.classList.toggle('open');
        e.stopPropagation();
      });

      if (elements.downloadCloseBtn) {
        elements.downloadCloseBtn.addEventListener('click', () => {
          elements.downloadDrawer.classList.remove('open');
        });
      }

      document.addEventListener('click', (e) => {
        if (!e.target.closest('#download-drawer') && !e.target.closest('#download-panel-btn')) {
          elements.downloadDrawer.classList.remove('open');
        }
      });
    }
  }

  /* ==========================================
     4. Theme Toggle and Responsive Menu
     ========================================== */
  function setupThemeToggle() {
    elements.themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (!elements.themeToggleBtn) return;

    elements.themeToggleBtn.addEventListener('click', () => {
      if (activeTheme === 'dark') {
        document.body.classList.add('light-theme');
        activeTheme = 'light';
        elements.themeToggleBtn.querySelector('.sun-icon').classList.remove('hidden');
        elements.themeToggleBtn.querySelector('.moon-icon').classList.add('hidden');
        if (window.GameHub.Particles) window.GameHub.Particles.setTheme(true);
      } else {
        document.body.classList.remove('light-theme');
        activeTheme = 'dark';
        elements.themeToggleBtn.querySelector('.sun-icon').classList.add('hidden');
        elements.themeToggleBtn.querySelector('.moon-icon').classList.remove('hidden');
        if (window.GameHub.Particles) window.GameHub.Particles.setTheme(false);
      }
    });
  }

  function setupMobileMenu() {
    elements.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    elements.mobileCloseBtn = document.getElementById('mobile-close-btn');
    elements.mobileDrawer = document.getElementById('mobile-drawer');
    elements.drawerOverlay = document.getElementById('drawer-overlay');

    if (elements.mobileMenuBtn && elements.mobileDrawer && elements.drawerOverlay) {
      elements.mobileMenuBtn.addEventListener('click', () => {
        elements.mobileDrawer.classList.add('open');
        elements.drawerOverlay.classList.add('active');
      });

      const closeMenu = () => {
        elements.mobileDrawer.classList.remove('open');
        elements.drawerOverlay.classList.remove('active');
      };

      elements.mobileCloseBtn.addEventListener('click', closeMenu);
      elements.drawerOverlay.addEventListener('click', closeMenu);
      
      // Close drawer when link clicked
      elements.mobileDrawer.addEventListener('click', (e) => {
        if (e.target.closest('.drawer-link') || e.target.closest('.drawer-cat-link')) {
          closeMenu();
        }
      });
    }
  }

  /* ==========================================
     5. Views Rendering Templates
     ========================================== */
  
  // Game Card HTML template generator
  function generateGameCardHTML(game) {
    const isFav = window.GameHub.Favorites.isFavorite(game.id);
    return `
      <div class="game-card glass clickable" onclick="window.location.hash='#game/${game.id}'">
        <div class="card-img-wrapper">
          <img src="${game.coverUrl}" alt="${game.title}" class="card-img" loading="lazy">
          <div class="card-rating-badge">
            <svg viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <span>${game.rating}</span>
          </div>
        </div>
        <div class="card-info">
          <span class="card-genre">${game.genre}</span>
          <h3 class="card-title">${game.title}</h3>
          <p class="card-desc">${game.shortDescription}</p>
          <div class="card-footer">
            <span class="card-price ${game.price === 0 ? 'free' : ''}">
              ${game.isPaid ? `$${game.price}` : 'FREE'}
            </span>
            <button class="card-btn clickable" aria-label="View Details">
              <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Dynamic View 1: HOME PAGE
  function renderHomeView() {
    // Trending, New releases, Top rated, Most downloaded arrays
    const games = window.GameHub.gamesData;
    const trending = games.filter(g => g.isTrending);
    const newReleases = games.filter(g => g.isNew);
    const topRated = [...games].sort((a,b) => b.rating - a.rating).slice(0, 4);
    const mostDownloaded = [...games].sort((a,b) => b.downloadCount - a.downloadCount).slice(0, 4);

    // Hero showcasing
    const heroGame = games.find(g => g.id === 'cyberpunk-2077') || games[0];

    mainContent.innerHTML = `
      <!-- Hero Section -->
      <div class="hero-carousel glass">
        <div class="hero-slide" style="background-image: url('${heroGame.heroUrl}')">
          <div class="hero-content">
            <span class="hero-badge">FEATURED GAME</span>
            <h1 class="hero-title">${heroGame.title}</h1>
            <div class="hero-meta">
              <div class="hero-rating">
                <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <span>${heroGame.rating} Rating</span>
              </div>
              <span class="hero-downloads">Downloads: ${heroGame.downloads}</span>
            </div>
            <p class="hero-desc">${heroGame.shortDescription}</p>
            <div class="hero-actions">
              <button class="primary-btn clickable" onclick="event.stopPropagation(); window.GameHub.App.handleGameAction('${heroGame.id}')">
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M5 20h14v-2H5v2zm7-18L5.33 8.67h4V14h5.33V8.67h4L12 2z"/></svg>
                ${heroGame.isPaid ? `Buy Now - $${heroGame.price}` : 'Download For Windows'}
              </button>
              <a href="#game/${heroGame.id}" class="secondary-btn clickable" style="text-decoration: none; display: flex; align-items: center; justify-content: center;">View Details</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Categories Navigation -->
      <div class="category-filter-section">
        <div class="section-header">
          <h2 class="section-title">Filter by Category</h2>
        </div>
        <div class="categories-pills">
          <a href="#home" class="nav-pill active">All Games</a>
          <a href="#category/Action" class="nav-pill">Action</a>
          <a href="#category/RPG" class="nav-pill">RPG</a>
          <a href="#category/Survival" class="nav-pill">Survival</a>
          <a href="#category/Sandbox" class="nav-pill">Sandbox</a>
          <a href="#category/Racing" class="nav-pill">Racing</a>
          <a href="#category/Multiplayer" class="nav-pill">Multiplayer</a>
          <a href="#category/Adventure" class="nav-pill">Adventure</a>
        </div>
      </div>

      <!-- Trending Section with Carousel -->
      <div class="trending-carousel-container">
        <div class="section-header">
          <h2 class="section-title">Trending Games</h2>
        </div>
        <button class="swiper-btn swiper-btn-prev clickable" id="slide-prev-btn">
          <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.42z"/></svg>
        </button>
        <div class="trending-slider" id="trending-slider">
          ${trending.map(generateGameCardHTML).join('')}
        </div>
        <button class="swiper-btn swiper-btn-next clickable" id="slide-next-btn">
          <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M8.59 16.58L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.42z"/></svg>
        </button>
      </div>

      <!-- Grid Sections Split -->
      <div class="grid-split-layouts" style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 48px;">
        <!-- New Releases -->
        <div class="home-list-sec">
          <div class="section-header">
            <h2 class="section-title">New Releases</h2>
          </div>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${newReleases.map(game => `
              <div class="download-item-card glass-hover glass clickable" onclick="window.location.hash='#game/${game.id}'" style="align-items: center;">
                <img src="${game.coverUrl}" alt="${game.title}" class="download-item-img" style="width: 60px; height: 80px;">
                <div style="display: flex; flex-direction: column; gap: 4px; flex-grow: 1;">
                  <span style="font-family: var(--font-header); font-weight: 700; font-size: 16px;">${game.title}</span>
                  <span style="font-size: 12px; color: var(--accent-secondary); font-weight: 600;">${game.genre}</span>
                  <span style="font-size: 13px; color: var(--text-secondary);">${game.isPaid ? `$${game.price}` : 'FREE'}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 4px; color: #fbbf24; font-size: 13px; font-weight: 600;">
                  <svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  <span>${game.rating}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Top Rated Games -->
        <div class="home-list-sec">
          <div class="section-header">
            <h2 class="section-title">Top Rated</h2>
          </div>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${topRated.map(game => `
              <div class="download-item-card glass-hover glass clickable" onclick="window.location.hash='#game/${game.id}'" style="align-items: center;">
                <img src="${game.coverUrl}" alt="${game.title}" class="download-item-img" style="width: 60px; height: 80px;">
                <div style="display: flex; flex-direction: column; gap: 4px; flex-grow: 1;">
                  <span style="font-family: var(--font-header); font-weight: 700; font-size: 16px;">${game.title}</span>
                  <span style="font-size: 12px; color: var(--accent-secondary); font-weight: 600;">${game.genre}</span>
                  <span style="font-size: 13px; color: var(--text-secondary);">${game.isPaid ? `$${game.price}` : 'FREE'}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 4px; color: #fbbf24; font-size: 13px; font-weight: 600;">
                  <svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  <span>${game.rating}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Most Downloaded (All Games Grid Layout) -->
      <div>
        <div class="section-header">
          <h2 class="section-title">Most Downloaded</h2>
        </div>
        <div class="games-grid">
          ${mostDownloaded.map(generateGameCardHTML).join('')}
        </div>
      </div>
    `;

    // Carousel buttons scroll logic
    setupCarouselScroll();
    
    // Highlight home tab in header
    updateHeaderActiveLinks('home');
  }

  function setupCarouselScroll() {
    const slider = document.getElementById('trending-slider');
    const prev = document.getElementById('slide-prev-btn');
    const next = document.getElementById('slide-next-btn');

    if (!slider || !prev || !next) return;

    prev.addEventListener('click', () => {
      slider.scrollBy({ left: -310, behavior: 'smooth' });
    });

    next.addEventListener('click', () => {
      slider.scrollBy({ left: 310, behavior: 'smooth' });
    });
  }

  // Dynamic View 2: CATEGORY VIEW
  function renderCategoryView(params) {
    const category = params.name;
    const games = window.GameHub.gamesData.filter(g => {
      return g.genre.toLowerCase() === category.toLowerCase() || 
             g.categories.some(c => c.toLowerCase() === category.toLowerCase());
    });

    mainContent.innerHTML = `
      <div class="back-btn-wrapper">
        <a href="#home" class="back-link clickable">
          <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          Back to Store
        </a>
      </div>

      <div class="section-header">
        <h2 class="section-title">${category} Games</h2>
      </div>

      ${games.length === 0 ? `
        <div class="empty-view glass">
          <svg viewBox="0 0 24 24" width="60" height="60" class="empty-view-icon"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
          <h3>No Games Found</h3>
          <p>We couldn't find any games under the category "${category}".</p>
        </div>
      ` : `
        <div class="games-grid">
          ${games.map(generateGameCardHTML).join('')}
        </div>
      `}
    `;

    updateHeaderActiveLinks(`category/${category}`);
  }

  // Dynamic View 3: WISHLIST VIEW
  function renderWishlistView() {
    const listIds = window.GameHub.Favorites.getWishlist();
    const games = window.GameHub.gamesData.filter(g => listIds.includes(g.id));

    mainContent.innerHTML = `
      <div class="back-btn-wrapper">
        <a href="#home" class="back-link clickable">
          <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          Back to Store
        </a>
      </div>

      <div class="section-header">
        <h2 class="section-title">My Wishlist</h2>
      </div>

      ${games.length === 0 ? `
        <div class="empty-view glass">
          <svg viewBox="0 0 24 24" width="60" height="60" class="empty-view-icon"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          <h3>Your Wishlist is Empty</h3>
          <p>Browse through the store and click the heart icon or "Add to Favorites" to build your gaming list.</p>
          <a href="#home" class="primary-btn clickable" style="text-decoration: none; margin-top: 16px;">EXPLORE STORE</a>
        </div>
      ` : `
        <div class="games-grid">
          ${games.map(generateGameCardHTML).join('')}
        </div>
      `}
    `;

    updateHeaderActiveLinks('wishlist');
  }

  // Dynamic View 4: LIBRARY VIEW (OWNED GAMES)
  function renderLibraryView() {
    const user = window.GameHub.Auth.getUser();
    
    // Fetch owned games. Free games are automatically "owned" or accessible
    const games = window.GameHub.gamesData.filter(g => !g.isPaid || user.ownedGames.includes(g.id));

    mainContent.innerHTML = `
      <div class="back-btn-wrapper">
        <a href="#home" class="back-link clickable">
          <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          Back to Store
        </a>
      </div>

      <div class="section-header">
        <h2 class="section-title">My Game Library</h2>
        <span style="font-size: 13px; color: var(--accent-secondary); font-weight: 700;">OWNED GAMES: ${games.length}</span>
      </div>

      ${games.length === 0 ? `
        <div class="empty-view glass">
          <svg viewBox="0 0 24 24" width="60" height="60" class="empty-view-icon"><path fill="currentColor" d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0-2-.9-2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/></svg>
          <h3>Your Library is Empty</h3>
          <p>Please log in or acquire free games to populate your library catalog.</p>
        </div>
      ` : `
        <div class="games-grid">
          ${games.map(generateGameCardHTML).join('')}
        </div>
      `}
    `;

    updateHeaderActiveLinks('library');
  }

  // Dynamic View 5: DETAILED GAME PAGE
  function renderDetailView(params) {
    const gameId = params.id;
    const game = getGameById(gameId);

    if (!game) {
      mainContent.innerHTML = `
        <div class="empty-view glass">
          <h3>Game Not Found</h3>
          <p>The game catalog item you are looking for does not exist.</p>
          <a href="#home" class="primary-btn clickable" style="text-decoration: none;">Return Home</a>
        </div>
      `;
      return;
    }

    // Add to recently viewed list
    if (!recentlyViewed.includes(gameId)) {
      recentlyViewed.unshift(gameId);
      recentlyViewed = recentlyViewed.slice(0, 4); // Limit to 4 items
    }

    // Checking wishlist state
    const isFav = window.GameHub.Favorites.isFavorite(game.id);
    const user = window.GameHub.Auth.getUser();
    const isOwned = !game.isPaid || user.ownedGames.includes(game.id);

    // Filter related games by category (except current game)
    const related = window.GameHub.gamesData
      .filter(g => g.id !== game.id && (g.genre === game.genre || g.categories.some(c => game.categories.includes(c))))
      .slice(0, 3);

    mainContent.innerHTML = `
      <!-- Breadcrumbs -->
      <div class="back-btn-wrapper">
        <a href="#home" class="back-link clickable">
          <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          Back to Store
        </a>
      </div>

      <!-- Detail Hero Banner -->
      <div class="detail-hero glass">
        <div class="detail-hero-backdrop" style="background-image: url('${game.heroUrl}')"></div>
        <div class="detail-hero-container">
          <img src="${game.coverUrl}" alt="${game.title}" class="detail-cover-card">
          <div class="detail-hero-info">
            <span class="hero-badge" style="background: rgba(0,0,0,0.5); border: 1px solid var(--glass-border);">${game.genre}</span>
            <h1 class="detail-title">${game.title}</h1>
            <div class="hero-meta">
              <div class="hero-rating">
                <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <span>${game.rating} Rating</span>
              </div>
              <span class="hero-downloads" style="color: var(--text-secondary);">Downloads: ${game.downloads}</span>
            </div>
            <div class="detail-actions">
              <button class="primary-btn clickable" id="detail-action-btn">
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M5 20h14v-2H5v2zm7-18L5.33 8.67h4V14h5.33V8.67h4L12 2z"/></svg>
                <span id="detail-action-text">${isOwned ? 'Download for Windows' : `Buy Now - $${game.price}`}</span>
              </button>
              
              <button class="secondary-btn clickable" id="detail-fav-btn" style="display: flex; align-items: center; gap: 8px;">
                <svg class="heart-icon" viewBox="0 0 24 24" width="18" height="18">
                  <path fill="${isFav ? 'var(--accent-tertiary)' : 'none'}" stroke="${isFav ? 'var(--accent-tertiary)' : 'currentColor'}" stroke-width="2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                <span id="detail-fav-text">${isFav ? 'Wishlisted' : 'Add to Favorites'}</span>
              </button>

              <button class="secondary-btn clickable" id="detail-share-btn" style="display: flex; align-items: center; gap: 8px;">
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.8 2.04.8 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.8l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Split Layout Details Grid -->
      <div class="detail-body-layout">
        
        <!-- Left Column: Media & Main Description -->
        <div class="detail-main-col">
          
          <!-- Tabs Navigation -->
          <div class="glass" style="border-radius: var(--border-radius-md); padding: 6px; display: flex; gap: 8px;">
            <button class="auth-tab active" id="tab-desc-btn" style="padding: 10px; font-size: 14px;">Overview</button>
            <button class="auth-tab" id="tab-gallery-btn" style="padding: 10px; font-size: 14px;">Screenshots</button>
            <button class="auth-tab" id="tab-req-btn" style="padding: 10px; font-size: 14px;">Specs & Requirements</button>
            <button class="auth-tab" id="tab-reviews-btn" style="padding: 10px; font-size: 14px;">Gamer Reviews (${game.reviews.length})</button>
          </div>

          <!-- TAB PANEL 1: OVERVIEW -->
          <div class="detail-tab-panel" id="panel-overview">
            <div class="detail-section-card glass" style="margin-bottom: 24px;">
              <h3 class="detail-section-title">About the Game</h3>
              <p class="detail-description">${game.fullDescription}</p>
            </div>
            
            <div class="detail-section-card glass">
              <h3 class="detail-section-title">Key Features</h3>
              <ul class="features-list">
                ${game.features.map(feat => `
                  <li>
                    <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    <span>${feat}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>

          <!-- TAB PANEL 2: SCREENSHOTS & TRAILERS -->
          <div class="detail-tab-panel hidden" id="panel-gallery">
            <div class="detail-section-card glass" style="margin-bottom: 24px;">
              <h3 class="detail-section-title">Gameplay Trailer</h3>
              <div class="video-player-wrapper">
                <iframe src="https://www.youtube.com/embed/${game.trailerEmbedId}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
              </div>
            </div>

            <div class="detail-section-card glass">
              <h3 class="detail-section-title">Screenshot Showcase</h3>
              <div class="gallery-grid">
                ${game.screenshots.map((url, i) => `
                  <div class="gallery-item clickable" onclick="window.GameHub.App.openLightbox('${url}')">
                    <img src="${url}" alt="Screenshot ${i+1}" loading="lazy">
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- TAB PANEL 3: SYSTEM REQUIREMENTS -->
          <div class="detail-tab-panel hidden" id="panel-req">
            <div class="detail-section-card glass">
              <h3 class="detail-section-title">System Requirements (PC)</h3>
              <div class="requirements-grid">
                <div class="req-col">
                  <h4>MINIMUM REQUIREMENTS</h4>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Operating System</span>
                    <span class="req-spec-value">${game.requirements.minimum.os}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Processor</span>
                    <span class="req-spec-value">${game.requirements.minimum.cpu}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Memory</span>
                    <span class="req-spec-value">${game.requirements.minimum.ram}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Graphics</span>
                    <span class="req-spec-value">${game.requirements.minimum.gpu}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">DirectX</span>
                    <span class="req-spec-value">${game.requirements.minimum.directx}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Storage</span>
                    <span class="req-spec-value">${game.requirements.minimum.storage}</span>
                  </div>
                </div>

                <div class="req-col">
                  <h4>RECOMMENDED REQUIREMENTS</h4>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Operating System</span>
                    <span class="req-spec-value">${game.requirements.recommended.os}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Processor</span>
                    <span class="req-spec-value">${game.requirements.recommended.cpu}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Memory</span>
                    <span class="req-spec-value">${game.requirements.recommended.ram}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Graphics</span>
                    <span class="req-spec-value">${game.requirements.recommended.gpu}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">DirectX</span>
                    <span class="req-spec-value">${game.requirements.recommended.directx}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Storage</span>
                    <span class="req-spec-value">${game.requirements.recommended.storage}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB PANEL 4: REVIEWS -->
          <div class="detail-tab-panel hidden" id="panel-reviews">
            <div class="detail-section-card glass">
              <h3 class="detail-section-title">Gamer Feedbacks</h3>
              
              <!-- Review Summary card -->
              <div class="reviews-summary-card">
                <div class="summary-score">
                  <span class="score-num">${game.rating}</span>
                  <div class="score-stars">
                    ★★★★★
                  </div>
                  <span style="font-size: 11px; color: var(--text-secondary); margin-top: 4px;">Average Store Score</span>
                </div>
                <div style="flex-grow: 1;">
                  <p style="font-size: 14px; font-weight: 600; margin-bottom: 6px;">Verifiable Purchase Ratings</p>
                  <p style="font-size: 12px; color: var(--text-secondary); line-height: 1.5;">This score matches only customers who verified ownership of files. Review moderation follows GameHub guidelines.</p>
                </div>
              </div>

              <!-- Reviews list container -->
              <div class="reviews-list" id="reviews-list-container">
                ${game.reviews.map(rev => `
                  <div class="review-item">
                    <div class="review-header">
                      <div class="review-user-info">
                        <img src="https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(rev.username)}" alt="User" class="review-avatar">
                        <span class="review-username">${rev.username}</span>
                      </div>
                      <span class="review-date">${rev.date}</span>
                    </div>
                    <div style="margin-bottom: 8px;">
                      <span class="review-stars">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</span>
                    </div>
                    <p class="review-comment">${rev.comment}</p>
                  </div>
                `).join('')}
              </div>

              <!-- Write a Review panel -->
              <div class="write-review-card">
                <h4 style="font-size: 15px; font-weight: 700; margin-bottom: 12px;">Submit Gamer Feedback</h4>
                <div class="star-selector" id="feedback-star-selector">
                  <button class="star-btn selected clickable" data-val="1"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></button>
                  <button class="star-btn selected clickable" data-val="2"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></button>
                  <button class="star-btn selected clickable" data-val="3"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></button>
                  <button class="star-btn selected clickable" data-val="4"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></button>
                  <button class="star-btn clickable" data-val="5"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></button>
                </div>
                <textarea class="review-textarea" id="feedback-comment" placeholder="Write your review comments here... (Minimum 10 characters)"></textarea>
                <button class="primary-btn clickable" id="submit-review-btn">SUBMIT VERIFIED REVIEW</button>
              </div>

            </div>
          </div>

        </div>

        <!-- Right Column: Sidebar info and Related games -->
        <div class="detail-side-col">
          
          <!-- Game Metadata -->
          <div class="metadata-card glass">
            <h3 class="detail-section-title" style="font-size: 18px; margin-bottom: 12px;">Store Details</h3>
            
            <div class="meta-row">
              <span class="meta-label">Publisher</span>
              <span class="meta-value">GameHub Studios</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Release Date</span>
              <span class="meta-value">${game.releaseDate}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Platform</span>
              <span class="meta-value">PC (Windows)</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Multiplayer</span>
              <span class="meta-value">${game.categories.includes('Multiplayer') ? 'Co-op / Online' : 'Single Player'}</span>
            </div>
          </div>

          <!-- Related Games list -->
          <div class="related-games-card">
            <h3 class="detail-section-title" style="font-size: 18px; margin-bottom: 16px;">Related Games</h3>
            <div style="display: flex; flex-direction: column; gap: 16px;">
              ${related.map(rel => `
                <div class="download-item-card glass-hover glass clickable" onclick="window.location.hash='#game/${rel.id}'" style="padding: 12px; align-items: center;">
                  <img src="${rel.coverUrl}" alt="${rel.title}" class="download-item-img" style="width: 45px; height: 60px;">
                  <div style="display: flex; flex-direction: column; gap: 2px; flex-grow: 1;">
                    <span style="font-family: var(--font-header); font-weight: 700; font-size: 14px; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; max-width: 140px;">${rel.title}</span>
                    <span style="font-size: 11px; color: var(--accent-secondary); font-weight: 600;">${rel.genre}</span>
                  </div>
                  <div style="font-size: 13px; font-weight: 700; color: var(--text-primary);">
                    ${rel.isPaid ? `$${rel.price}` : 'FREE'}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

        </div>

      </div>
    `;

    // Hook events inside details
    setupDetailsViewEvents(game);
    updateHeaderActiveLinks(`game/${game.id}`);
  }

  // Lightbox overlay screenshot viewer
  function openLightbox(url) {
    const lightbox = document.createElement('div');
    lightbox.className = 'auth-modal-wrapper';
    lightbox.style.zIndex = '99999';
    lightbox.innerHTML = `
      <div class="modal-backdrop" style="background-color: rgba(0,0,0,0.9);"></div>
      <div style="position: relative; max-width: 90vw; max-height: 90vh; z-index: 10;">
        <img src="${url}" alt="Screenshot Showcase" style="width: auto; height: auto; max-width: 100%; max-height: 90vh; object-fit: contain; border-radius: var(--border-radius-md); border: 2px solid var(--glass-border); box-shadow: var(--card-shadow);">
        <button class="close-btn" style="position: absolute; top: -40px; right: 0; background: none; border: none; color: white; cursor: pointer;">
          <svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>
      </div>
    `;
    
    document.body.appendChild(lightbox);

    const close = () => lightbox.remove();
    lightbox.querySelector('.modal-backdrop').addEventListener('click', close);
    lightbox.querySelector('.close-btn').addEventListener('click', close);
  }

  function setupDetailsViewEvents(game) {
    // 1. Action Purchase/Download Button
    const actionBtn = document.getElementById('detail-action-btn');
    if (actionBtn) {
      actionBtn.addEventListener('click', () => {
        handleGameAction(game.id);
      });
    }

    // 2. Favorite Wishlist toggler
    const favBtn = document.getElementById('detail-fav-btn');
    const favIcon = favBtn.querySelector('.heart-icon path');
    const favText = document.getElementById('detail-fav-text');
    if (favBtn) {
      favBtn.addEventListener('click', () => {
        const added = window.GameHub.Favorites.toggleFavorite(game.id);
        if (added) {
          favIcon.setAttribute('fill', 'var(--accent-tertiary)');
          favIcon.setAttribute('stroke', 'var(--accent-tertiary)');
          favText.textContent = 'Wishlisted';
          showToast(`💖 Added ${game.title} to your wishlist.`);
        } else {
          favIcon.setAttribute('fill', 'none');
          favIcon.setAttribute('stroke', 'currentColor');
          favText.textContent = 'Add to Favorites';
          showToast(`💔 Removed ${game.title} from your wishlist.`);
        }
      });
    }

    // 3. Share Button
    const shareBtn = document.getElementById('detail-share-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        // Copy link simulation
        const dummyUrl = `${window.location.origin}${window.location.pathname}#game/${game.id}`;
        navigator.clipboard.writeText(dummyUrl).then(() => {
          showToast('🔗 Shareable game link copied to clipboard!');
        }).catch(() => {
          showToast('🔗 Link: ' + dummyUrl);
        });
      });
    }

    // 4. Tabs navigation click handlers
    const tabs = {
      desc: document.getElementById('tab-desc-btn'),
      gallery: document.getElementById('tab-gallery-btn'),
      req: document.getElementById('tab-req-btn'),
      reviews: document.getElementById('tab-reviews-btn')
    };

    const panels = {
      desc: document.getElementById('panel-overview'),
      gallery: document.getElementById('panel-gallery'),
      req: document.getElementById('panel-req'),
      reviews: document.getElementById('panel-reviews')
    };

    Object.keys(tabs).forEach(key => {
      if (tabs[key]) {
        tabs[key].addEventListener('click', () => {
          // Deactivate all
          Object.values(tabs).forEach(t => t.classList.remove('active'));
          Object.values(panels).forEach(p => p.classList.add('hidden'));

          // Activate clicked
          tabs[key].classList.add('active');
          panels[key].classList.remove('hidden');
        });
      }
    });

    // 5. Star Selector in Review form
    const starBtnList = document.querySelectorAll('#feedback-star-selector .star-btn');
    let selectedRating = 4; // default
    
    starBtnList.forEach(btn => {
      btn.addEventListener('click', () => {
        selectedRating = parseInt(btn.getAttribute('data-val'));
        
        starBtnList.forEach(s => {
          const val = parseInt(s.getAttribute('data-val'));
          if (val <= selectedRating) {
            s.classList.add('selected');
          } else {
            s.classList.remove('selected');
          }
        });
      });
    });

    // 6. Review Submit click
    const submitReviewBtn = document.getElementById('submit-review-btn');
    const commentInput = document.getElementById('feedback-comment');
    
    if (submitReviewBtn && commentInput) {
      submitReviewBtn.addEventListener('click', () => {
        const comment = commentInput.value.trim();
        if (comment.length < 10) {
          showToast('⚠️ Review comment must be at least 10 characters long.');
          return;
        }

        const user = window.GameHub.Auth.getUser();
        const username = user.isLoggedIn ? user.username : 'AnonymousGamer';

        // Add review to data
        const newReview = {
          username,
          rating: selectedRating,
          date: new Date().toISOString().split('T')[0],
          comment
        };

        game.reviews.unshift(newReview);
        
        // Re-calculate average score (simulated average adjustment)
        const totalRating = game.reviews.reduce((acc, r) => acc + r.rating, 0);
        game.rating = parseFloat((totalRating / game.reviews.length).toFixed(1));

        // Add XP to user
        window.GameHub.Auth.addXP(40);

        // Render reviews list instantly
        const container = document.getElementById('reviews-list-container');
        if (container) {
          container.innerHTML = game.reviews.map(rev => `
            <div class="review-item">
              <div class="review-header">
                <div class="review-user-info">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(rev.username)}" alt="User" class="review-avatar">
                  <span class="review-username">${rev.username}</span>
                </div>
                <span class="review-date">${rev.date}</span>
              </div>
              <div style="margin-bottom: 8px;">
                <span class="review-stars">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</span>
              </div>
              <p class="review-comment">${rev.comment}</p>
            </div>
          `).join('');
        }

        // Reset text
        commentInput.value = '';
        showToast('📝 Review submitted! +40 XP granted.');
      });
    }
  }

  // Universal Buy/Download button action handler
  function handleGameAction(gameId) {
    const game = getGameById(gameId);
    if (!game) return;

    const user = window.GameHub.Auth.getUser();

    // 1. Free Game
    if (!game.isPaid) {
      window.GameHub.Downloads.startDownload(game.id, game.title, game.coverUrl);
      elements.downloadDrawer.classList.add('open');
      showToast(`📥 Installing ${game.title}... check download progress.`);
      return;
    }

    // 2. Paid Game - check if owned
    const isOwned = user.ownedGames.includes(game.id);
    if (isOwned) {
      window.GameHub.Downloads.startDownload(game.id, game.title, game.coverUrl);
      elements.downloadDrawer.classList.add('open');
      showToast(`📥 Installing ${game.title}... check download progress.`);
      return;
    }

    // 3. Paid Game - needs checkout
    if (!user.isLoggedIn) {
      openAuthModal();
      showToast('🔑 Please sign in to purchase paid games.');
      return;
    }

    // Attempt purchase
    const res = window.GameHub.Auth.purchaseGame(game.id, game.price);
    if (res.success) {
      showToast(`🛒 Purchased ${game.title}! Wallet updated.`);
      
      // Auto-start download after buying
      setTimeout(() => {
        window.GameHub.Downloads.startDownload(game.id, game.title, game.coverUrl);
        elements.downloadDrawer.classList.add('open');
        
        // Refresh details page view to update "Buy Now" to "Download" button
        if (window.location.hash === `#game/${game.id}`) {
          renderDetailView({ id: game.id });
        }
      }, 800);
    } else {
      showToast(`❌ ${res.message}`);
    }
  }

  /* ==========================================
     6. Navigation link matching highlight
     ========================================== */
  function updateHeaderActiveLinks(activeHash) {
    // Reset all links
    const links = document.querySelectorAll('.nav-link, .drawer-link');
    links.forEach(l => l.classList.remove('active'));

    // Desktop
    if (activeHash === 'home') {
      const hLink = document.getElementById('nav-home');
      if (hLink) hLink.classList.add('active');
      const dHome = document.getElementById('drawer-home');
      if (dHome) dHome.classList.add('active');
    } else if (activeHash === 'wishlist') {
      const wLink = document.getElementById('nav-wishlist');
      if (wLink) wLink.classList.add('active');
      const dWish = document.getElementById('drawer-wishlist');
      if (dWish) dWish.classList.add('active');
    } else if (activeHash === 'library') {
      const dLib = document.getElementById('drawer-library');
      if (dLib) dLib.classList.add('active');
    }
  }

  /* ==========================================
     7. Initialization and routing integration
     ========================================== */
  function init() {
    mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    // Cache common DOM nodes
    elements.toast = document.getElementById('toast-notification');
    elements.toastMessage = document.getElementById('toast-message');

    // 1. Setup global elements
    setupSearch();
    setupAuthEvents();
    setupDownloadPanelEvents();
    setupThemeToggle();
    setupMobileMenu();

    // 2. Setup listeners for models
    window.GameHub.Auth.registerListener(updateAuthUI);
    window.GameHub.Downloads.registerListener(updateDownloadsUI);

    // 3. Register routing states
    window.GameHub.Router.on('home', renderHomeView);
    window.GameHub.Router.on('category/:name', renderCategoryView);
    window.GameHub.Router.on('wishlist', renderWishlistView);
    window.GameHub.Router.on('library', renderLibraryView);
    window.GameHub.Router.on('game/:id', renderDetailView);
    
    // Set fallback default routing
    window.GameHub.Router.setDefault(renderHomeView);

    // 4. Initialize modules
    if (window.GameHub.Particles) window.GameHub.Particles.init();
    if (window.GameHub.Cursor) window.GameHub.Cursor.init();
    if (window.GameHub.Router) window.GameHub.Router.init();
  }

  return {
    init,
    showToast,
    openLightbox,
    handleGameAction
  };
})();

// Document Ready Bootstrap initialization
document.addEventListener('DOMContentLoaded', () => {
  window.GameHub.App.init();
});
