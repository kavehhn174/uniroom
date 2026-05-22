const fs = require('fs');
const path = require('path');

class ErrorLocalization {
  constructor({ errorsPath, defaultLanguage } = {}) {
    this.errorsPath =
      errorsPath || path.join(__dirname, 'errors.json');
    this.defaultLanguage = defaultLanguage || 'english';
    this.errors = this.loadErrors();
  }

  loadErrors() {
    const raw = fs.readFileSync(this.errorsPath, 'utf8');
    return JSON.parse(raw);
  }

  normalizeLanguage(language) {
    if (!language) return 'english';
    const normalized = language.toLowerCase();
    if (normalized.startsWith('en') || normalized === 'english') {
      return 'english';
    }
    return 'english';
  }

  replacePlaceholders(message, params) {
    if (!message) return message;
    return message.replace(/#(\w+)#/g, (match, key) => {
      if (params && Object.prototype.hasOwnProperty.call(params, key)) {
        return String(params[key]);
      }
      return match;
    });
  }

  translate(errorKey, params = {}, language) {
    const lang = this.normalizeLanguage(language);
    const entry = this.errors[errorKey] || this.errors.UnknownError;
    const message =
      entry[lang] || entry.english || 'Unexpected error occurred.';
    return {
      message: this.replacePlaceholders(message, params),
      code: entry.code || 'GEN_000',
      errorKey
    };
  }
}

module.exports = ErrorLocalization;
