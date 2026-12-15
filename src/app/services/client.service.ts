import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { Client } from '../models/client.model';

/**
 * Manages client authentication and active client balance state.
 */
@Injectable({
  providedIn: 'root',
})
export class ClientService {
  /** In-memory dummy client accounts for terminal login. */
  private readonly clients: Client[] = [
    { clientId: 'C101', pin: '1234', clientName: 'Alex Mercer', balance: 2500 },
    { clientId: 'C102', pin: '5678', clientName: 'Priya Nair', balance: 5000 },
    { clientId: 'C103', pin: '0000', clientName: 'Samir Patel', balance: 750 },
  ];

  private readonly currentClientSubject = new BehaviorSubject<Client | null>(null);
  readonly currentClient$: Observable<Client | null> = this.currentClientSubject.asObservable();

  /**
   * Verifies clientId and PIN. On success, sets the active client and returns it.
   */
  login(clientId: string, pin: string): Observable<Client> {
    const trimmedId = clientId.trim().toUpperCase();
    const trimmedPin = pin.trim();

    const found = this.clients.find(
      (c) => c.clientId.toUpperCase() === trimmedId && c.pin === trimmedPin
    );

    if (!found) {
      return throwError(() => new Error('Invalid Client ID or PIN.'));
    }

    // Emit a shallow copy so subscribers react to balance updates cleanly
    const activeClient: Client = { ...found };
    this.currentClientSubject.next(activeClient);
    return of(activeClient);
  }

  /**
   * Logs out the current client and returns the terminal to anonymous mode.
   */
  logout(): void {
    this.currentClientSubject.next(null);
  }

  /**
   * Deducts stake from the logged-in client's balance and returns the new balance.
   */
  deductBalance(stake: number): number {
    const current = this.currentClientSubject.value;
    if (!current) {
      throw new Error('No client is currently logged in.');
    }
    const newBalance = current.balance - stake;

    // Persist updated balance in the in-memory store as well
    const stored = this.clients.find((c) => c.clientId === current.clientId);
    if (stored) {
      stored.balance = newBalance;
    }

    this.currentClientSubject.next({ ...current, balance: newBalance });
    return newBalance;
  }

  getCurrentClient(): Client | null {
    return this.currentClientSubject.value;
  }
}

