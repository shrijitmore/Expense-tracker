import { parse } from 'date-fns';

export const parseReceiptData = async (rawText) => {
  try {
    // Extract date using regex
    const dateMatch = rawText.match(/Date:\s*(\d{4}-\d{2}-\d{2})/);
    const date = dateMatch ? dateMatch[1] : new Date().toISOString().split('T')[0];

    // Extract total amount
    const amountMatch = rawText.match(/Total:\s*[\$£€¥]?([\d,.]+)/);
    const amount = amountMatch ? parseFloat(amountMatch[1].replace(',', '')) : 0;

    // Extract currency symbol
    const currencySymbols = {
      '$': 'USD',
      '£': 'GBP',
      '€': 'EUR',
      '¥': 'JPY'
    };
    const currencyMatch = rawText.match(/[\$£€¥]/);
    const currency = currencyMatch ? currencySymbols[currencyMatch[0]] : 'USD';

    // Extract vendor
    const storeMatch = rawText.match(/Store:\s*([^\n]+)/);
    const vendor = storeMatch ? storeMatch[1].trim() : 'Unknown Vendor';

    // Suggest category based on vendor or items
    const category = suggestCategory(rawText);

    return {
      date,
      original_amount: amount,
      original_currency: currency,
      vendor,
      category,
      raw_text: rawText
    };
  } catch (error) {
    logger.error('Receipt parsing error:', error);
    throw error;
  }
};

function suggestCategory(text) {
  const categories = {
    'groceries': ['food', 'grocery', 'supermarket', 'walmart', 'produce'],
    'electronics': ['electronics', 'technology', 'computer', 'phone'],
    'dining': ['restaurant', 'cafe', 'coffee', 'dining'],
    'transport': ['gas', 'fuel', 'transport', 'uber'],
    'household': ['home', 'furniture', 'cleaning']
  };

  const textLower = text.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => textLower.includes(keyword))) {
      return category;
    }
  }

  return 'other';
}