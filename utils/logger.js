/**
 * Lightweight logger used across the framework so console output stays
 * consistent and easy to scan in CI logs.
 */
class Logger {
  static _timestamp() {
    return new Date().toISOString();
  }

  static info(message) {
    console.log(`[INFO]  ${this._timestamp()} - ${message}`);
  }

  static step(message) {
    console.log(`[STEP]  ${this._timestamp()} - ${message}`);
  }

  static warn(message) {
    console.warn(`[WARN]  ${this._timestamp()} - ${message}`);
  }

  static error(message) {
    console.error(`[ERROR] ${this._timestamp()} - ${message}`);
  }

  static success(message) {
    console.log(`[PASS]  ${this._timestamp()} - ${message}`);
  }
}

module.exports = { Logger };
