;(() => {
  const root = document.documentElement
  const stored = localStorage.getItem("fm_theme")
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
  const initial = stored || (prefersDark ? "dark" : "light")
  setTheme(initial)

  function setTheme(t) {
    if (t === "dark") document.documentElement.setAttribute("data-theme", "dark")
    else document.documentElement.removeAttribute("data-theme")
    localStorage.setItem("fm_theme", t)
  }

  window.toggleTheme = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark"
    setTheme(isDark ? "light" : "dark")
  }

  // Login role switcher
  window.setPortal = (portal) => {
    const hidden = document.getElementById("portal")
    hidden.value = portal
    const warn = document.getElementById("cook-warning")
    warn.style.display = portal === "cook" ? "block" : "none"
    // Submit small form to store portal in session so Spring can redirect properly after login
    document.getElementById("portal-form").submit()
  }

  // Category highlight banner toggle
  window.pickCategory = (cat) => {
    const chips = document.querySelectorAll(".category-chip")
    chips.forEach((c) => c.setAttribute("aria-selected", c.dataset.cat === cat ? "true" : "false"))
    const banner = document.getElementById("trust-banner")
    if (banner) banner.style.display = "block"
  }
})()
