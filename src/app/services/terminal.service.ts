import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LedgerEntry } from '../models/ledger.model';

/**
 * Manages the Terminal Balance and both Terminal & Client Ledgers.
 */
@Injectable({
  providedIn: 'root',
})
export class TerminalService {
  private readonly terminalBalanceSubject = new BehaviorSubject<number>(10000);
  readonly terminalBalance$: Observable<number> = this.terminalBalanceSubject.asObservable();

  private readonly terminalLedgerSubject = new BehaviorSubject<LedgerEntry[]>([]);
  readonly terminalLedger$: Observable<LedgerEntry[]> = this.terminalLedgerSubject.asObservable();

  private readonly clientLedgers = new Map<string, LedgerEntry[]>();
  private readonly activeClientLedgerSubject = new BehaviorSubject<LedgerEntry[]>([]);
  readonly activeClientLedger$: Observable<LedgerEntry[]> = this.activeClientLedgerSubject.asObservable();

  /**
   * Records an anonymous cash bet: Terminal Balance increases by stake.
   */
  recordAnonymousBet(ticketNo: number, market: string, stake: number): void {
    const newBalance = this.terminalBalanceSubject.value + stake;
    this.terminalBalanceSubject.next(newBalance);

    const entry: LedgerEntry = {
      timestamp: new Date(),
      description: `${market} bet, Ticket ${ticketNo}`,
      amount: stake,
      resultingBalance: newBalance,
    };

    this.terminalLedgerSubject.next([entry, ...this.terminalLedgerSubject.value]);
  }

  /**
   * Records a logged-in client bet in that client's ledger.
   */
  recordClientBet(
    clientId: string,
    ticketNo: number,
    market: string,
    stake: number,
    resultingBalance: number
  ): void {
    const entry: LedgerEntry = {
      timestamp: new Date(),
      description: `${market} bet, Ticket ${ticketNo}`,
      amount: -stake,
      resultingBalance,
    };

    const existing = this.clientLedgers.get(clientId) ?? [];
    const updated = [entry, ...existing];
    this.clientLedgers.set(clientId, updated);
    this.activeClientLedgerSubject.next(updated);
  }

  /**
   * Loads the ledger entries for the newly logged-in client (or clears on logout).
   */
  syncClientLedger(clientId: string | null): void {
    if (!clientId) {
      this.activeClientLedgerSubject.next([]);
      return;
    }
    this.activeClientLedgerSubject.next(this.clientLedgers.get(clientId) ?? []);
  }
}

