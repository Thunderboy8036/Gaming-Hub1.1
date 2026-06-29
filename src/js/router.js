// GameHub Hash Routing Engine
// Manages URL-based single-page-application state navigation

window.GameHub = window.GameHub || {};

window.GameHub.Router = (() => {
  const routes = [];
  let defaultHandler = null;

  function addRoute(pattern, callback) {
    // Convert pattern (like 'game/:id') into a regex
    const paramNames = [];
    const regexSource = pattern
      .replace(/:([a-zA-Z0-9_]+)/g, (_, name) => {
        paramNames.push(name);
        return '([^/]+)';
      })
      .replace(/\//g, '\\/');
    
    const regex = new RegExp(`^#${regexSource}$`);
    routes.push({ regex, paramNames, callback });
  }

  function setDefault(callback) {
    defaultHandler = callback;
  }

  function resolveRoute() {
    let path = window.location.hash;
    
    // Fallback to pathname if hash is not set (supporting clean URLs on Vercel)
    if (!path || path === '#') {
      const pathname = window.location.pathname;
      if (pathname === '/' || pathname === '/index.html') {
        path = '#home';
      } else {
        path = '#' + pathname.replace(/^\/|\/$/g, '');
      }
    }
    
    // Find matching route
    for (const route of routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, index) => {
          params[name] = decodeURIComponent(match[index + 1]);
        });
        route.callback(params);
        return;
      }
    }

    // fallback to default
    if (defaultHandler) {
      defaultHandler();
    }
  }

  function navigate(hash) {
    window.location.hash = hash;
  }

  function init() {
    window.addEventListener('hashchange', resolveRoute);
    // Resolve initial page load
    setTimeout(resolveRoute, 50);
  }

  return {
    on: addRoute,
    setDefault,
    navigate,
    init
  };
})();
