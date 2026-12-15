/**
 * Supported betting market types on the terminal.
 * - WIN: Pick the runner that finishes 1st.
 * - TRIFECTA: Pick 1st, 2nd, and 3rd in exact order.
 * - PICK 4: Pick the winner of each of 4 consecutive races.
 */
export type MarketType = 'WIN' | 'TRIFECTA' | 'PICK 4';

/**
 * Represents a single horse/runner competing in a race.
 */
export interface Runner {
  runnerNo: number;
  runnerName: string;
  odds: number;
}

/**
 * Represents a single race within a meeting.
 */
export interface Race {
  raceNumber: number;
  startTime: string;
  supportedMarkets: MarketType[];
  runners: Runner[];
}

/**
 * Represents a race day held at a single venue.
 */
export interface Meeting {
  meetingCode: string;
  meetingName: string;
  venueName: string;
  meetingDate: string;
  races: Race[];
}

