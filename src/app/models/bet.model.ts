import { MarketType, Race } from './meeting.model';

/**
 * Abstract base class for all bet types.
 * Encapsulates common bet properties and enforces market-specific validation.
 */
export abstract class BaseBet {
  constructor(
    public readonly market: MarketType,
    public readonly raceNumber: number,
    public readonly selections: number[],
    public readonly stake: number
  ) {}

  /**
   * Validates the bet's selections and stake against the meeting's races.
   * @param races All races in the current meeting.
   * @returns An error message string if invalid, or null if valid.
   */
  abstract validate(races: Race[]): string | null;

  /**
   * Helper to check whether a runner number exists in a given race.
   */
  protected runnerExists(race: Race | undefined, runnerNo: number): boolean {
    if (!race) return false;
    return race.runners.some((r) => r.runnerNo === runnerNo);
  }
}

/**
 * WIN bet: pick 1 runner to finish 1st in the selected race.
 */
export class WinBet extends BaseBet {
  constructor(raceNumber: number, selections: number[], stake: number) {
    super('WIN', raceNumber, selections, stake);
  }

  override validate(races: Race[]): string | null {
    if (this.selections.length !== 1) {
      return 'WIN bet requires exactly 1 runner selection.';
    }
    const race = races.find((r) => r.raceNumber === this.raceNumber);
    if (!race) {
      return `Race ${this.raceNumber} does not exist.`;
    }
    if (!this.runnerExists(race, this.selections[0])) {
      return `Runner #${this.selections[0]} does not exist in Race ${this.raceNumber}.`;
    }
    if (this.stake <= 0) {
      return 'Stake must be greater than 0.';
    }
    return null;
  }
}

/**
 * TRIFECTA bet: pick 3 distinct runners to finish 1st, 2nd, and 3rd in exact order.
 */
export class TrifectaBet extends BaseBet {
  constructor(raceNumber: number, selections: number[], stake: number) {
    super('TRIFECTA', raceNumber, selections, stake);
  }

  override validate(races: Race[]): string | null {
    if (this.selections.length !== 3) {
      return 'TRIFECTA bet requires exactly 3 runner selections.';
    }
    const race = races.find((r) => r.raceNumber === this.raceNumber);
    if (!race) {
      return `Race ${this.raceNumber} does not exist.`;
    }
    for (const runnerNo of this.selections) {
      if (!this.runnerExists(race, runnerNo)) {
        return `Runner #${runnerNo} does not exist in Race ${this.raceNumber}.`;
      }
    }
    const unique = new Set(this.selections);
    if (unique.size !== 3) {
      return 'TRIFECTA cannot contain duplicate runner numbers.';
    }
    if (this.stake <= 0) {
      return 'Stake must be greater than 0.';
    }
    return null;
  }
}

/**
 * PICK 4 bet: pick the winner of each of 4 consecutive races starting from raceNumber.
 */
export class Pick4Bet extends BaseBet {
  constructor(raceNumber: number, selections: number[], stake: number) {
    super('PICK 4', raceNumber, selections, stake);
  }

  override validate(races: Race[]): string | null {
    if (this.selections.length !== 4) {
      return 'PICK 4 bet requires exactly 4 runner selections.';
    }
    for (let i = 0; i < 4; i++) {
      const targetRaceNo = this.raceNumber + i;
      const race = races.find((r) => r.raceNumber === targetRaceNo);
      if (!race) {
        return `Race ${targetRaceNo} does not exist for PICK 4 leg ${i + 1}.`;
      }
      if (!this.runnerExists(race, this.selections[i])) {
        return `Runner #${this.selections[i]} does not exist in Race ${targetRaceNo}.`;
      }
    }
    if (this.stake <= 0) {
      return 'Stake must be greater than 0.';
    }
    return null;
  }
}

