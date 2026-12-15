import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { BaseBet } from '../models/bet.model';
import { Client } from '../models/client.model';
import { Race } from '../models/meeting.model';
import { Ticket, TicketSelection } from '../models/ticket.model';
import { ClientService } from './client.service';
import { TerminalService } from './terminal.service';

/**
 * Manages in-memory session tickets, bet placement, and ticket search.
 */
@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private nextTicketNo = 1001;
  private readonly ticketsSubject = new BehaviorSubject<Ticket[]>([]);
  readonly tickets$: Observable<Ticket[]> = this.ticketsSubject.asObservable();

  constructor(
    private readonly clientService: ClientService,
    private readonly terminalService: TerminalService
  ) {}

  /**
   * Validates and places a bet, returning an Observable of the newly created Ticket.
   */
  placeBet(bet: BaseBet, races: Race[], client: Client | null): Observable<Ticket> {
    const validationError = bet.validate(races);
    if (validationError) {
      return throwError(() => new Error(validationError));
    }

    if (client && client.balance < bet.stake) {
      return throwError(
        () =>
          new Error(
            `Insufficient client balance ($${client.balance.toFixed(2)}) for stake $${bet.stake.toFixed(2)}.`
          )
      );
    }

    // Build enriched selections with runner names
    const selections: TicketSelection[] = bet.selections.map((runnerNo, index) => {
      const targetRaceNo = bet.market === 'PICK 4' ? bet.raceNumber + index : bet.raceNumber;
      const race = races.find((r) => r.raceNumber === targetRaceNo);
      const runner = race?.runners.find((r) => r.runnerNo === runnerNo);
      return {
        raceNumber: targetRaceNo,
        runnerNo,
        runnerName: runner ? runner.runnerName : `Runner ${runnerNo}`,
      };
    });

    const ticket: Ticket = {
      ticketNo: this.nextTicketNo++,
      market: bet.market,
      raceNumber: bet.raceNumber,
      selections,
      stake: bet.stake,
      timestamp: new Date(),
      clientId: client ? client.clientId : null,
    };

    // Update balances and ledgers
    if (client) {
      const newBalance = this.clientService.deductBalance(bet.stake);
      this.terminalService.recordClientBet(
        client.clientId,
        ticket.ticketNo,
        ticket.market,
        ticket.stake,
        newBalance
      );
    } else {
      this.terminalService.recordAnonymousBet(ticket.ticketNo, ticket.market, ticket.stake);
    }

    // Prepend newest ticket first
    this.ticketsSubject.next([ticket, ...this.ticketsSubject.value]);

    return of(ticket);
  }

  /**
   * Searches session tickets by Ticket No, market, or runner name.
   */
  searchTickets(query: string): Ticket[] {
    const q = query.trim().toLowerCase();
    const all = this.ticketsSubject.value;
    if (!q) return all;

    return all.filter((t) => {
      if (t.ticketNo.toString().includes(q)) return true;
      if (t.market.toLowerCase().includes(q)) return true;
      return t.selections.some((s) => s.runnerName.toLowerCase().includes(q));
    });
  }
}

