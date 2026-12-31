// Browser storage se saved value lena
export function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('wl_' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Value ko browser storage mein save karna
export function save(key, value) {
  try {
    localStorage.setItem('wl_' + key, JSON.stringify(value));
  } catch {
    // Storage band ho to app phir bhi chalti rahe
  }
}
