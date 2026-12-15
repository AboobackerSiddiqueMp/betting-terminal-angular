/**
 * Represents a registered customer who can log in at the terminal.
 */
export interface Client {
  clientId: string;
  pin: string;
  clientName: string;
  balance: number;
}

