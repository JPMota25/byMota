// Applies the saved theme before React mounts (avoids a flash). External file to comply with the CSP (no inline script).
;(function () {
  try {
    var mode = localStorage.getItem('mui-mode')
    var scheme =
      mode === 'light' || mode === 'dark'
        ? mode
        : mode === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark'
    var root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(scheme)
  } catch (e) {
    /* storage blocked: keep dark */
  }
})()
