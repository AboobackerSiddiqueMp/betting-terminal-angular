import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { BettingPanelComponent } from './components/betting-panel/betting-panel.component';
import { ClientBarComponent } from './components/client-bar/client-bar.component';
import { MeetingPanelComponent } from './components/meeting-panel/meeting-panel.component';
import { LedgerModalComponent } from './components/modals/ledger-modal.component';
import { InstructionsModalComponent } from './components/modals/instructions-modal.component';
import { TicketDetailModalComponent } from './components/modals/ticket-detail-modal.component';
import { TicketSearchModalComponent } from './components/modals/ticket-search-modal.component';
import { TicketsPanelComponent } from './components/tickets-panel/tickets-panel.component';
import { BaseBet } from './models/bet.model';
import { Client } from './models/client.model';
import { LedgerEntry } from './models/ledger.model';
import { Meeting } from './models/meeting.model';
import { Ticket } from './models/ticket.model';
import { ClientService } from './services/client.service';
import { MeetingService } from './services/meeting.service';
import { TerminalService } from './services/terminal.service';
import { TicketService } from './services/ticket.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MeetingPanelComponent,
    ClientBarComponent,
    BettingPanelComponent,
    TicketsPanelComponent,
    TicketDetailModalComponent,
    TicketSearchModalComponent,
    LedgerModalComponent,
    InstructionsModalComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit, OnDestroy {
  @ViewChild(ClientBarComponent) clientBar?: ClientBarComponent;
  @ViewChild(BettingPanelComponent) bettingPanel?: BettingPanelComponent;

  private readonly destroy$ = new Subject<void>();

  meeting: Meeting | null = null;
  currentClient: Client | null = null;
  terminalBalance = 0;
  tickets: Ticket[] = [];
  terminalLedger: LedgerEntry[] = [];
  clientLedger: LedgerEntry[] = [];

  loginError: string | null = null;
  statusMessage: { text: string; type: 'success' | 'error' | 'info' } = {
    text: 'Terminal ready. Press F2 for Client Login, or W / T / F4 to select a market.',
    type: 'info',
  };

  // Modal states
  selectedTicketForDetail: Ticket | null = null;
  isSearchModalOpen = false;
  isLedgerModalOpen = false;
  isInstructionsModalOpen = true;

  constructor(
    private readonly meetingService: MeetingService,
    private readonly clientService: ClientService,
    private readonly terminalService: TerminalService,
    private readonly ticketService: TicketService
  ) {}

  ngOnInit(): void {
    this.meetingService
      .getMeeting()
      .pipe(takeUntil(this.destroy$))
      .subscribe((meeting) => {
        this.meeting = meeting;
      });

    this.clientService.currentClient$
      .pipe(takeUntil(this.destroy$))
      .subscribe((client) => {
        this.currentClient = client;
        this.terminalService.syncClientLedger(client ? client.clientId : null);
      });

    this.terminalService.terminalBalance$
      .pipe(takeUntil(this.destroy$))
      .subscribe((balance) => {
        this.terminalBalance = balance;
      });

    this.ticketService.tickets$
      .pipe(takeUntil(this.destroy$))
      .subscribe((tickets) => {
        this.tickets = tickets;
      });

    this.terminalService.terminalLedger$
      .pipe(takeUntil(this.destroy$))
      .subscribe((entries) => {
        this.terminalLedger = entries;
      });

    this.terminalService.activeClientLedger$
      .pipe(takeUntil(this.destroy$))
      .subscribe((entries) => {
        this.clientLedger = entries;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardShortcut(event: KeyboardEvent): void {
    const key = event.key;

    if (key === 'Escape') {
      this.selectedTicketForDetail = null;
      this.isSearchModalOpen = false;
      this.isLedgerModalOpen = false;
      this.isInstructionsModalOpen = false;
      return;
    }

    if (key === 'F2') {
      event.preventDefault();
      this.clientBar?.focusClientId();
      return;
    }

    if (key === 'F4') {
      event.preventDefault();
      this.bettingPanel?.selectMarket('PICK 4');
      return;
    }

    if (key === 'F6') {
      event.preventDefault();
      this.isLedgerModalOpen = false;
      this.isSearchModalOpen = true;
      return;
    }

    if (key === 'F8') {
      event.preventDefault();
      this.isSearchModalOpen = false;
      this.isLedgerModalOpen = true;
      return;
    }

    // Ignore letter/number shortcuts when typing inside an input or when a modal is open
    const target = event.target as HTMLElement | null;
    const isInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
    if (isInput || this.isSearchModalOpen || this.isLedgerModalOpen || this.selectedTicketForDetail || this.isInstructionsModalOpen) {
      return;
    }

    if (key === 'w' || key === 'W') {
      event.preventDefault();
      this.bettingPanel?.selectMarket('WIN');
    } else if (key === 't' || key === 'T') {
      event.preventDefault();
      this.bettingPanel?.selectMarket('TRIFECTA');
    } else if (['1', '2', '3', '4', '5'].includes(key)) {
      event.preventDefault();
      this.bettingPanel?.selectRace(Number(key));
    }
  }

  onLoginAttempt(credentials: { clientId: string; pin: string }): void {
    this.loginError = null;
    this.clientService
      .login(credentials.clientId, credentials.pin)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (client) => {
          this.statusMessage = {
            text: `Client ${client.clientName} (${client.clientId}) logged in.`,
            type: 'success',
          };
        },
        error: (err: Error) => {
          this.loginError = err.message;
          this.statusMessage = { text: err.message, type: 'error' };
        },
      });
  }

  onLogout(): void {
    this.clientService.logout();
    this.loginError = null;
    this.statusMessage = {
      text: 'Client logged out. Terminal is in Anonymous mode.',
      type: 'info',
    };
  }

  onBetSubmitted(bet: BaseBet): void {
    const races = this.meeting?.races ?? [];
    this.ticketService
      .placeBet(bet, races, this.currentClient)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (ticket) => {
          this.bettingPanel?.resetSelectionArea();
          this.statusMessage = {
            text: `Ticket #${ticket.ticketNo} placed (${ticket.market}, Stake: $${ticket.stake.toFixed(2)}).`,
            type: 'success',
          };
        },
        error: (err: Error) => {
          this.statusMessage = { text: err.message, type: 'error' };
        },
      });
  }

  onValidationError(message: string): void {
    this.statusMessage = { text: message, type: 'error' };
  }

  openTicketFromSearch(ticket: Ticket): void {
    this.isSearchModalOpen = false;
    this.selectedTicketForDetail = ticket;
  }
}
