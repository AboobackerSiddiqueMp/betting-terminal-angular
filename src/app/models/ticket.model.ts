import { MarketType } from './meeting.model';

/**
 * Represents a single runner selection on a placed ticket, enriched with race & runner name.
 */
export interface TicketSelection {
  raceNumber: number;
  runnerNo: number;
  runnerName: string;
}

/**
 * Represents a betting receipt issued when a bet is placed.
 */
export interface Ticket {
  ticketNo: number;
  market: MarketType;
  raceNumber: number;
  selections: TicketSelection[];
  stake: number;
  timestamp: Date;
  clientId: string | null;
}

