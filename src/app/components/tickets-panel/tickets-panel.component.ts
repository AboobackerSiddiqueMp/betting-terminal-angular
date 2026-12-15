import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ticket } from '../../models/ticket.model';

/**
 * Right column Tickets card: displays session tickets (newest first).
 */
@Component({
  selector: 'app-tickets-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="flex-1 bg-surface-container-low border border-outline-variant rounded-lg flex flex-col h-full min-h-[360px] overflow-hidden">
      <header class="flex items-center justify-between px-gutter-lg py-gutter-sm bg-surface-container border-b border-outline-variant">
        <h2 class="font-label text-label-md text-on-surface uppercase">TICKETS</h2>
        <span class="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline-variant rounded-xs font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {{ tickets.length }}
        </span>
      </header>

      <div class="flex-1 overflow-y-auto p-gutter-md space-y-gutter-xs">
        @if (tickets.length === 0) {
          <div class="h-full flex items-center justify-center p-gutter-xl text-center">
            <p class="font-body text-body-md text-outline">No tickets placed in this session.</p>
          </div>
        } @else {
          @for (ticket of tickets; track ticket.ticketNo) {
            <button
              type="button"
              (click)="selectTicket.emit(ticket)"
              class="w-full text-left bg-surface-container-lowest hover:bg-surface-container border border-outline-variant hover:border-primary rounded-sm px-gutter-md py-gutter-sm transition-colors flex items-center justify-between"
            >
              <div>
                <div class="font-mono text-mono-sm text-tertiary">#{{ ticket.ticketNo }}</div>
                <div class="font-mono text-label-sm text-outline">
                  {{ ticket.market }} · R{{ ticket.raceNumber }}
                </div>
              </div>
              <div class="font-mono text-mono-sm text-secondary tabular-nums">
                {{ ticket.stake | currency: 'USD':'symbol':'1.2-2' }}
              </div>
            </button>
          }
        }
      </div>
    </article>
  `,
})
export class TicketsPanelComponent {
  @Input() tickets: Ticket[] = [];
  @Output() selectTicket = new EventEmitter<Ticket>();
}
