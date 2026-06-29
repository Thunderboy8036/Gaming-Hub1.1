// GameHub Authentication & Wallet System
// Manages local user account, leveling, and a virtual credit wallet for game purchases

window.GameHub = window.GameHub || {};

window.GameHub.Auth = (() => {
  const STORAGE_KEY = 'gamehub_user';
  
  // Default guest/new user profile
  const defaultUser = {
    isLoggedIn: false,
    username: 'Guest Warrior',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=150&auto=format&fit=crop',
    level: 1,
    xp: 0,
    walletBalance: 150.00,
    ownedGames: [] // IDs of bought/owned games
  };

  let currentUser = { ...defaultUser };
  let listeners = [];

  function loadUser() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        currentUser = JSON.parse(data);
      } catch (e) {
        currentUser = { ...defaultUser };
      }
    } else {
      currentUser = { ...defaultUser };
    }
  }

  function saveUser() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
    notifyListeners();
  }

  function registerListener(callback) {
    listeners.push(callback);
    callback(currentUser); // Initial trigger
  }

  function notifyListeners() {
    listeners.forEach(cb => cb(currentUser));
  }

  function login(username, password) {
    // Simulating login - any non-empty credentials succeed
    if (!username.trim()) return { success: false, message: 'Username is required.' };
    
    currentUser.isLoggedIn = true;
    currentUser.username = username;
    // Set a cool gamer avatar
    currentUser.avatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(username)}`;
    saveUser();
    return { success: true };
  }

  function register(username, email, password) {
    if (!username.trim() || !email.trim()) {
      return { success: false, message: 'All fields are required.' };
    }
    currentUser.isLoggedIn = true;
    currentUser.username = username;
    currentUser.avatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(username)}`;
    currentUser.level = 1;
    currentUser.xp = 50;
    currentUser.walletBalance = 150.00;
    currentUser.ownedGames = [];
    saveUser();
    return { success: true };
  }

  function logout() {
    currentUser = { ...defaultUser };
    saveUser();
  }

  function addXP(amount) {
    if (!currentUser.isLoggedIn) return;
    currentUser.xp += amount;
    // Simple level up calculation: 100 XP per level
    const nextLevel = Math.floor(currentUser.xp / 100) + 1;
    if (nextLevel > currentUser.level) {
      currentUser.level = nextLevel;
      // Triggers a level up visual or notification if needed
    }
    saveUser();
  }

  function purchaseGame(gameId, price) {
    if (!currentUser.isLoggedIn) {
      return { success: false, requireLogin: true, message: 'Please log in to purchase games.' };
    }
    
    if (currentUser.ownedGames.includes(gameId)) {
      return { success: true, message: 'You already own this game.' };
    }

    if (currentUser.walletBalance >= price) {
      currentUser.walletBalance -= price;
      currentUser.ownedGames.push(gameId);
      // Give buying XP!
      currentUser.xp += 150;
      const nextLevel = Math.floor(currentUser.xp / 100) + 1;
      currentUser.level = Math.max(currentUser.level, nextLevel);
      
      saveUser();
      return { success: true, message: 'Purchase successful!' };
    } else {
      return { success: false, message: `Insufficient wallet balance. You need $${(price - currentUser.walletBalance).toFixed(2)} more.` };
    }
  }

  function refundWallet(amount) {
    if (!currentUser.isLoggedIn) return;
    currentUser.walletBalance += amount;
    saveUser();
  }

  function hasPurchased(gameId) {
    return currentUser.ownedGames.includes(gameId);
  }

  // Load user data upon module load
  loadUser();

  return {
    getUser: () => currentUser,
    login,
    register,
    logout,
    addXP,
    purchaseGame,
    refundWallet,
    hasPurchased,
    registerListener
  };
})();
