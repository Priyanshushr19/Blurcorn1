const validator = require('validator');

function isValidEmail(email) {
  return typeof email === 'string' && validator.isEmail(email.trim());
}

function isValidPhone(phone) {
  if (typeof phone !== 'string') return false;
  const cleaned = phone.replace(/[\s\-()+.]/g, '');
  return /^\d{7,15}$/.test(cleaned);
}

module.exports = { isValidEmail, isValidPhone };
