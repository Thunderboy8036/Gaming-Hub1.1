// GameHub Favorites / Wishlist Module
// Tracks the favorited games and stores them in localStorage

window.GameHub = window.GameHub || {};

window.GameHub.Favorites = (() => {
  const STORAGE_KEY = 'gamehub_wishlist';
  let wishlist = [];
  let listeners = [];

  function loadWishlist() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        wishlist = JSON.parse(data);
      } catch (e) {
        wishlist = [];
      }
    }
  }

  function saveWishlist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    notifyListeners();
  }

  function registerListener(callback) {
    listeners.push(callback);
    callback(wishlist);
  }

  function notifyListeners() {
    listeners.forEach(cb => cb(wishlist));
  }

  function toggleFavorite(gameId) {
    const index = wishlist.indexOf(gameId);
    let added = false;
    
    if (index === -1) {
      wishlist.push(gameId);
      added = true;
      // Add a little XP for engaging with the store
      if (window.GameHub.Auth) {
        window.GameHub.Auth.addXP(20);
      }
    } else {
      wishlist.splice(index, 1);
    }
    
    saveWishlist();
    return added;
  }

  function isFavorite(gameId) {
    return wishlist.includes(gameId);
  }

  // Load wishlist on load
  loadWishlist();

  return {
    getWishlist: () => wishlist,
    toggleFavorite,
    isFavorite,
    registerListener
  };
})();
