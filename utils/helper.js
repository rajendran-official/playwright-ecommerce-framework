/**
 * Generic reusable helper methods shared across page objects and tests.
 */
class Helper {
  /**
   * Strip currency symbol and parse a price string like "$29.99" into a float.
   * @param {string} priceText
   * @returns {number}
   */
  static parsePrice(priceText) {
    return parseFloat(priceText.replace('$', '').trim());
  }

  /**
   * Sum an array of price strings (e.g. ["$29.99", "$9.99"]) and return a
   * rounded total as a number.
   * @param {string[]} priceTexts
   * @returns {number}
   */
  static sumPrices(priceTexts) {
    const total = priceTexts.reduce((sum, p) => sum + Helper.parsePrice(p), 0);
    return Math.round(total * 100) / 100;
  }

  /**
   * Check whether an array is sorted alphabetically ascending.
   * @param {string[]} arr
   */
  static isSortedAZ(arr) {
    const sorted = [...arr].sort((a, b) => a.localeCompare(b));
    return JSON.stringify(arr) === JSON.stringify(sorted);
  }

  /**
   * Check whether an array is sorted alphabetically descending.
   * @param {string[]} arr
   */
  static isSortedZA(arr) {
    const sorted = [...arr].sort((a, b) => b.localeCompare(a));
    return JSON.stringify(arr) === JSON.stringify(sorted);
  }

  /**
   * Check whether a numeric array is sorted ascending.
   * @param {number[]} arr
   */
  static isSortedLowHigh(arr) {
    return arr.every((val, i) => i === 0 || arr[i - 1] <= val);
  }

  /**
   * Check whether a numeric array is sorted descending.
   * @param {number[]} arr
   */
  static isSortedHighLow(arr) {
    return arr.every((val, i) => i === 0 || arr[i - 1] >= val);
  }

  /**
   * Generate a random order number style string, useful for test reporting.
   */
  static randomId(prefix = 'TEST') {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }
}

module.exports = { Helper };
