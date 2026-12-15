import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ticket } from '../../models/ticket.model';

/**
 * F6 Popup: Search session tickets by Ticket No, market, or runner name.
 */
@Component({
  selector: 'app-ticket-search-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (open) {
      <div
        class="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        (click)="close.emit()"
      >
        <div
          class="bg-[#0d1f36] border border-blue-500/50 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          (click)="$event.stopPropagation()"
        >
          <div class="bg-[#132b4a] px-4 py-3 border-b border-slate-700 flex items-center justify-between">
            <h3 class="text-sm font-bold text-white">Search Tickets <span class="text-slate-400 font-normal">(F6)</span></h3>
            <button
              type="button"
              (click)="close.emit()"
              class="text-slate-400 hover:text-white text-xs px-2 py-1 rounded bg-slate-800"
            >
              Esc
            </button>
          </div>

          <div class="p-3 border-b border-slate-700">
            <input
              #searchInput
              type="text"
              [(ngModel)]="query"
              (ngModelChange)="onQueryChange()"
              placeholder="Search by Ticket No, market (WIN/TRIFECTA/PICK 4), or runner name..."
              class="w-full bg-[#081322] border border-slate-600 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div class="flex-1 overflow-y-auto p-3 space-y-1.5">
            @if (results.length === 0) {
              <div class="py-8 text-center text-xs text-slate-400">No matching tickets found.</div>
            } @else {
              @for (t of results; track t.ticketNo) {
                <button
                  type="button"
                  (click)="selectTicket.emit(t)"
                  class="w-full text-left bg-[#081322] hover:bg-[#173356] border border-slate-700 hover:border-amber-400/60 rounded px-3 py-2 flex items-center justify-between transition-colors"
                >
                  <div>
                    <div class="text-xs font-bold text-amber-400">
                      #{{ t.ticketNo }} · {{ t.market }} (R{{ t.raceNumber }})
                    </div>
                    <div class="text-[11px] text-slate-300 truncate max-w-xs">
                      {{ formatSelections(t) }}
                    </div>
                  </div>
                  <div class="text-xs font-mono font-semibold text-emerald-400">
                    {{ t.stake | currency: 'USD':'symbol':'1.2-2' }}
                  </div>
                </button>
              }
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class TicketSearchModalComponent implements OnChanges {
  @Input() open = false;
  @Input() tickets: Ticket[] = [];
  @Output() close = new EventEmitter<void>();
  @Output() selectTicket = new EventEmitter<Ticket>();

  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  query = '';
  results: Ticket[] = [];

  ngOnChanges(): void {
    if (this.open) {
      this.query = '';
      this.results = this.tickets;
      setTimeout(() => this.searchInput?.nativeElement.focus());
    }
  }

  onQueryChange(): void {
    const q = this.query.trim().toLowerCase();
    if (!q) {
      this.results = this.tickets;
      return;
    }
    this.results = this.tickets.filter((t) => {
      if (t.ticketNo.toString().includes(q)) return true;
      if (t.market.toLowerCase().includes(q)) return true;
      return t.selections.some((s) => s.runnerName.toLowerCase().includes(q));
    });
  }

  formatSelections(ticket: Ticket): string {
    return ticket.selections.map((s) => `#${s.runnerNo} ${s.runnerName}`).join(', ');
  }
}

