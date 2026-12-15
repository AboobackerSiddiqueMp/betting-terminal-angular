import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ticket } from '../../models/ticket.model';

/**
 * Popup displaying full details of a selected Ticket.
 */
@Component({
  selector: 'app-ticket-detail-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (ticket) {
      <div
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        (click)="close.emit()"
      >
        <div
          class="bg-[#0d1f36] border border-amber-500/50 rounded-xl w-full max-w-md shadow-2xl overflow-hidden"
          (click)="$event.stopPropagation()"
        >
          <div class="bg-[#132b4a] px-4 py-3 border-b border-slate-700 flex items-center justify-between">
            <h3 class="text-sm font-bold text-amber-400">Ticket #{{ ticket.ticketNo }}</h3>
            <button
              type="button"
              (click)="close.emit()"
              class="text-slate-400 hover:text-white text-xs px-2 py-1 rounded bg-slate-800"
            >
              Esc
            </button>
          </div>

          <div class="p-4 space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2 bg-[#081322] p-2.5 rounded border border-slate-700/80">
              <div>
                <div class="text-[10px] text-slate-400 uppercase">Market</div>
                <div class="font-bold text-white">{{ ticket.market }}</div>
              </div>
              <div>
                <div class="text-[10px] text-slate-400 uppercase">Starting Race</div>
                <div class="font-bold text-white">Race {{ ticket.raceNumber }}</div>
              </div>
              <div>
                <div class="text-[10px] text-slate-400 uppercase">Stake</div>
                <div class="font-bold font-mono text-emerald-400">
                  {{ ticket.stake | currency: 'USD':'symbol':'1.2-2' }}
                </div>
              </div>
              <div>
                <div class="text-[10px] text-slate-400 uppercase">Time</div>
                <div class="text-slate-200">{{ ticket.timestamp | date: 'mediumTime' }}</div>
              </div>
            </div>

            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Selections
              </div>
              <div class="space-y-1">
                @for (sel of ticket.selections; track $index) {
                  <div class="flex items-center justify-between bg-[#081322] px-3 py-1.5 rounded border border-slate-800">
                    <span class="text-slate-400">Race {{ sel.raceNumber }}</span>
                    <span class="font-semibold text-white">
                      <span class="text-amber-400 font-mono mr-1.5">#{{ sel.runnerNo }}</span>
                      {{ sel.runnerName }}
                    </span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class TicketDetailModalComponent {
  @Input() ticket: Ticket | null = null;
  @Output() close = new EventEmitter<void>();
}

