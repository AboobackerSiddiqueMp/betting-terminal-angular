/**
 * Represents a single transaction row in either the Terminal Ledger or Client Ledger.
 */
export interface LedgerEntry {
  timestamp: Date;
  description: string;
  /** Positive for cash-in (anonymous bet), negative for balance deduction (client bet). */
  amount: number;
  resultingBalance: number;
}

