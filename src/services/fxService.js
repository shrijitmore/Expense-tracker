import { logger } from '../utils/logger.js';

export const fxService = {
  async convert(amount, fromCurrency, toCurrency) {
    try {
      if (process.env.DEMO_MODE === 'true') {
        return this.getDemoConversion(amount, fromCurrency, toCurrency);
      }

      const response = await fetch(
        `${process.env.FX_API_URL}/convert?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`
      );

      const data = await response.json();
      return data.result;
    } catch (error) {
      logger.error('Currency conversion error:', error);
      return this.getDemoConversion(amount, fromCurrency, toCurrency);
    }
  },

  getDemoConversion(amount, fromCurrency, toCurrency) {
    const rates = {
      'USD': 1,
      'EUR': 0.92,
      'GBP': 0.79,
      'JPY': 150.27
    };

    const fromRate = rates[fromCurrency] || 1;
    const toRate = rates[toCurrency] || 1;
    return (amount / fromRate) * toRate;
  }
};