// ID se HTML element pakarne ka short tareeqa
export const $ = (id) => document.getElementById(id);

// Status message dikhana (loading ya error)
export const showStatus = (message) => {
  $('status').textContent = message;
};

// User ke likhe text ko HTML mein safe banana
export const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
