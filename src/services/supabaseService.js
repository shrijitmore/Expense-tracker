import { createClient } from '@supabase/supabase-js';
import { logger } from '../utils/logger.js';
import SQLite3 from 'sqlite3';
import { open } from 'sqlite';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

let sqliteDb = null;

const initSqlite = async () => {
  if (!sqliteDb) {
    sqliteDb = await open({
      filename: 'local.db',
      driver: SQLite3.Database
    });
    
    await sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS transactions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        vendor TEXT,
        date TEXT,
        original_amount REAL,
        original_currency TEXT,
        normalized_amount_base REAL,
        base_currency TEXT,
        category TEXT,
        raw_text TEXT,
        receipt_url TEXT,
        created_at TEXT
      )
    `);
  }
  return sqliteDb;
};

export const supabaseService = {
  async saveReceipt(receiptData) {
    try {
      if (process.env.DEMO_MODE === 'true') {
        return this.saveDemoReceipt(receiptData);
      }

      // Upload receipt image if exists
      let receipt_url = null;
      if (receiptData.file) {
        const { data, error } = await supabase.storage
          .from('receipts')
          .upload(
            `${receiptData.user_id}/${Date.now()}.jpg`,
            receiptData.file
          );

        if (error) throw error;
        receipt_url = data.path;
      }

      // Save to Supabase
      const { data, error } = await supabase
        .from('transactions')
        .insert([{
          ...receiptData,
          receipt_url,
          id: crypto.randomUUID()
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      logger.error('Supabase save error:', error);
      return this.saveDemoReceipt(receiptData);
    }
  },

  async saveDemoReceipt(receiptData) {
    try {
      const db = await initSqlite();
      const id = crypto.randomUUID();
      
      await db.run(
        `INSERT INTO transactions (
          id, user_id, vendor, date, original_amount, original_currency,
          normalized_amount_base, base_currency, category, raw_text,
          receipt_url, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          receiptData.user_id,
          receiptData.vendor,
          receiptData.date,
          receiptData.original_amount,
          receiptData.original_currency,
          receiptData.normalized_amount_base,
          receiptData.base_currency,
          receiptData.category,
          receiptData.raw_text,
          null,
          receiptData.created_at
        ]
      );

      return { ...receiptData, id };
    } catch (error) {
      logger.error('SQLite save error:', error);
      throw error;
    }
  }
};