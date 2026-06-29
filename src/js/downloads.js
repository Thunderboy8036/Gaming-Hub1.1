// GameHub Download Manager Module
// Simulates download tasks, background network speed increments, and persists state in localStorage

window.GameHub = window.GameHub || {};

window.GameHub.Downloads = (() => {
  const STORAGE_KEY = 'gamehub_downloads';
  let downloads = [];
  let listeners = [];
  let tickerInterval = null;

  // Approximate file sizes based on game requirements
  const gameSizes = {
    'cyberpunk-2077': 70.0,
    'elden-ring': 60.0,
    'valheim': 2.0,
    'minecraft': 4.0,
    'forza-horizon-5': 110.0,
    'hollow-knight': 9.0,
    'hades-ii': 10.0,
    'trackmania': 2.0,
    'super-tux-kart': 1.0,
    'mindustry': 0.3
  };

  function loadDownloads() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        downloads = JSON.parse(data);
        // If there were any active downloads, resume the ticker
        if (downloads.some(d => d.status === 'downloading')) {
          startTicker();
        }
      } catch (e) {
        downloads = [];
      }
    }
  }

  function saveDownloads() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(downloads));
    notifyListeners();
  }

  function registerListener(callback) {
    listeners.push(callback);
    callback(downloads);
  }

  function notifyListeners() {
    listeners.forEach(cb => cb(downloads));
  }

  function startTicker() {
    if (tickerInterval) return;
    
    tickerInterval = setInterval(() => {
      let activeCount = 0;
      
      downloads = downloads.map(item => {
        if (item.status !== 'downloading') return item;
        
        activeCount++;
        
        // Simulating speed between 35 MB/s and 85 MB/s
        const speedMB = 35 + Math.random() * 50;
        item.speed = `${speedMB.toFixed(1)} MB/s`;
        
        // Calculate progress increment
        // Size in MB = Size in GB * 1024
        const totalMB = item.totalSizeGB * 1024;
        const downloadedMB = (item.progress / 100) * totalMB;
        
        // Speed per second added to downloaded MB
        const newDownloadedMB = Math.min(downloadedMB + speedMB, totalMB);
        const newProgress = parseFloat(((newDownloadedMB / totalMB) * 100).toFixed(1));
        
        item.progress = newProgress;
        item.downloadedGB = parseFloat((newDownloadedMB / 1024).toFixed(2));
        
        // Calculate time remaining in seconds
        const remainingMB = totalMB - newDownloadedMB;
        const remainingSeconds = Math.ceil(remainingMB / speedMB);
        
        if (remainingSeconds > 60) {
          const minutes = Math.floor(remainingSeconds / 60);
          const seconds = remainingSeconds % 60;
          item.timeRemaining = `${minutes}m ${seconds}s`;
        } else {
          item.timeRemaining = `${remainingSeconds}s`;
        }

        if (newProgress >= 100) {
          item.progress = 100;
          item.status = 'completed';
          item.speed = '0.0 KB/s';
          item.timeRemaining = 'Completed';
          item.downloadedGB = item.totalSizeGB;
          
          // Toast or Level XP notification
          if (window.GameHub.Auth) {
            window.GameHub.Auth.addXP(100); // 100 XP for downloading a game!
          }
          triggerGameInstalledNotification(item.title);
        }

        return item;
      });

      saveDownloads();

      if (activeCount === 0) {
        stopTicker();
      }
    }, 1000);
  }

  function stopTicker() {
    if (tickerInterval) {
      clearInterval(tickerInterval);
      tickerInterval = null;
    }
  }

  function triggerGameInstalledNotification(gameTitle) {
    if (window.GameHub.App && window.GameHub.App.showToast) {
      window.GameHub.App.showToast(`🎉 ${gameTitle} has successfully downloaded and is ready to play!`);
    }
  }

  function startDownload(gameId, title, coverUrl) {
    // Check if already in downloads
    const existingIndex = downloads.findIndex(d => d.gameId === gameId);
    
    if (existingIndex !== -1) {
      // Resume if paused
      if (downloads[existingIndex].status === 'paused' || downloads[existingIndex].status === 'completed') {
        downloads[existingIndex].status = 'downloading';
        downloads[existingIndex].progress = downloads[existingIndex].progress >= 100 ? 0 : downloads[existingIndex].progress;
        saveDownloads();
        startTicker();
      }
      return;
    }

    const totalSize = gameSizes[gameId] || 10.0;

    downloads.push({
      gameId,
      title,
      coverUrl,
      status: 'downloading',
      progress: 0,
      totalSizeGB: totalSize,
      downloadedGB: 0,
      speed: 'Connecting...',
      timeRemaining: 'Calculating...'
    });

    saveDownloads();
    startTicker();
  }

  function pauseDownload(gameId) {
    downloads = downloads.map(item => {
      if (item.gameId === gameId && item.status === 'downloading') {
        item.status = 'paused';
        item.speed = 'Paused';
        item.timeRemaining = '--';
      }
      return item;
    });
    saveDownloads();
  }

  function resumeDownload(gameId) {
    downloads = downloads.map(item => {
      if (item.gameId === gameId && item.status === 'paused') {
        item.status = 'downloading';
        item.speed = 'Connecting...';
      }
      return item;
    });
    saveDownloads();
    startTicker();
  }

  function removeDownload(gameId) {
    downloads = downloads.filter(item => item.gameId !== gameId);
    saveDownloads();
  }

  // Load downloads database on load
  loadDownloads();

  return {
    getDownloads: () => downloads,
    startDownload,
    pauseDownload,
    resumeDownload,
    removeDownload,
    registerListener
  };
})();
