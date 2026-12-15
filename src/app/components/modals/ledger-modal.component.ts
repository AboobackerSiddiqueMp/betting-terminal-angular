import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LedgerEntry } from '../../models/ledger.model';

/**
 * F8 Popup: Displays either the Terminal Ledger (anonymous) or Client Ledger (logged-in).
 */
@Component({
  selector: 'app-ledger-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div
        class="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        (click)="close.emit()"
      >
        <div
          class="bg-[#0d1f36] border border-emerald-500/50 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          (click)="$event.stopPropagation()"
        >
          <div class="bg-[#132b4a] px-4 py-3 border-b border-slate-700 flex items-center justify-between">
            <h3 class="text-sm font-bold text-emerald-400">
              {{ title }} <span class="text-slate-400 font-normal">(F8)</span>
            </h3>
            <button
              type="button"
              (click)="close.emit()"
              class="text-slate-400 hover:text-white text-xs px-2 py-1 rounded bg-slate-800"
            >
              Esc
            </button>
          </div>

          <div class="flex-1 overflow-y-auto p-3">
            @if (entries.length === 0) {
              <div class="py-10 text-center text-xs text-slate-400">No ledger transactions yet.</div>
            } @else {
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="bg-[#081322] text-slate-400 text-[10px] uppercase border-b border-slate-700">
                    <th class="py-2 px-3">Date & Time</th>
                    <th class="py-2 px-3">Description</th>
                    <th class="py-2 px-3 text-right">Amount</th>
                    <th class="py-2 px-3 text-right">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  @for (row of entries; track $index) {
                    <tr class="border-b border-slate-800/70 hover:bg-slate-800/40">
                      <td class="py-2 px-3 text-slate-300">{{ row.timestamp | date: 'short' }}</td>
                      <td class="py-2 px-3 text-white font-medium">{{ row.description }}</td>
                      <td
                        class="py-2 px-3 text-right font-mono font-semibold"
                        [ngClass]="row.amount >= 0 ? 'text-emerald-400' : 'text-rose-400'"
                      >
                        {{ row.amount >= 0 ? '+' : '' }}{{ row.amount | currency: 'USD':'symbol':'1.2-2' }}
                      </td>
                      <td class="py-2 px-3 text-right font-mono text-amber-400 font-semibold">
                        {{ row.resultingBalance | currency: 'USD':'symbol':'1.2-2' }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class LedgerModalComponent {
  @Input() open = false;
  @Input() title = 'Terminal Ledger';
  @Input() entries: LedgerEntry[] = [];
  @Output() close = new EventEmitter<void>();
}

