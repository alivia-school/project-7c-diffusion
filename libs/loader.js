(() => {
  if (document.getElementById('page-loader')) return;


  const css = `
    #page-loader {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: grid;
      place-items: center;
      align-content: center;
      gap: 12px;
      background: #fff;
      color: #013365;
      font: 500 14px/1.4 system-ui, -apple-system, sans-serif;
      transition: opacity 0.25s ease, visibility 0.25s ease;
    }

    #page-loader.is-hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    #page-loader .loader-spinner {
      width: 36px;
      height: 36px;
      border: 3px solid rgba(255, 255, 255, 0.2);
      border-top-color: #0072a4;
      border-radius: 50%;
      animation: page-loader-spin 0.8s linear infinite;
    }

    @keyframes page-loader-spin {
      to { transform: rotate(360deg); }
    }
  `;

  const style = document.createElement('style');
  style.id = 'page-loader-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  const loader = document.createElement('div');
  loader.id = 'page-loader';
  loader.setAttribute('role', 'status');
  loader.setAttribute('aria-live', 'polite');

  const spinner = document.createElement('div');
  spinner.className = 'loader-spinner';
  spinner.setAttribute('aria-hidden', 'true');

  const label = document.createElement('span');
  label.textContent = 'Загрузка…';

  loader.append(spinner, label);
  (document.body || document.documentElement).appendChild(loader);

  let pageLoaded = document.readyState === 'complete';
  let pendingTasks = 0;
  let closed = false;

  const cleanup = () => {
    loader.remove();
    style.remove();
  };

  const hideLoader = () => {
    if (closed) return;
    closed = true;
    loader.classList.add('is-hidden');
    loader.addEventListener('transitionend', cleanup, { once: true });
    // На случай отключённых анимаций или prefers-reduced-motion
    setTimeout(cleanup, 350);
  };

  const tryHide = () => {
    if (pageLoaded && pendingTasks === 0) {
      hideLoader();
    }
  };

  window.trackJsTask = (promise) => {
    if (closed) return promise;
    pendingTasks += 1;
    return Promise.resolve(promise).finally(() => {
      pendingTasks -= 1;
      tryHide();
    });
  };


  if (!pageLoaded) {
    window.addEventListener(
      'load',
      () => {
        pageLoaded = true;
        tryHide();
      },
      { once: true }
    );
  } else {
    tryHide();
  }
})();