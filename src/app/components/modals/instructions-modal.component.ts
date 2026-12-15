import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Startup popup displaying terminal instructions, keyboard shortcuts, and dummy login credentials.
 */
@Component({
  selector: 'app-instructions-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div
        class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        (click)="close.emit()"
      >
        <div
          class="bg-[#0d1f36] border border-amber-500/50 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden"
          (click)="$event.stopPropagation()"
        >
          <div class="bg-[#132b4a] px-4 py-3 border-b border-slate-700 flex items-center justify-between">
            <h3 class="text-sm font-bold text-amber-400">Betting Terminal — Quick Guide</h3>
            <button
              type="button"
              (click)="close.emit()"
              class="text-slate-400 hover:text-white text-xs px-2 py-1 rounded bg-slate-800"
            >
              Esc
            </button>
          </div>

          <div class="p-4 space-y-3 text-xs text-slate-200">
            <div class="bg-[#081322] border border-slate-700/80 rounded p-3 space-y-1.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                1. Client Login (Optional)
              </div>
              <p class="text-slate-300">
                Dummy credentials (<span class="text-amber-400 font-mono">C101 / 1234</span>) are
                auto-populated. Press <span class="font-mono text-white">F2</span> to focus or
                click <span class="font-semibold text-white">Login</span>. Skip login for Anonymous
                cash bets.
              </p>
            </div>

            <div class="bg-[#081322] border border-slate-700/80 rounded p-3 space-y-1.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                2. Place a Bet
              </div>
              <ul class="space-y-1 text-slate-300 list-disc list-inside">
                <li>
                  Select Market: <span class="font-mono text-amber-400">W</span> (Win),
                  <span class="font-mono text-amber-400">T</span> (Trifecta), or
                  <span class="font-mono text-amber-400">F4</span> (Pick 4)
                </li>
                <li>
                  Select Race: Keys <span class="font-mono text-amber-400">1–5</span> (disabled races
                  do not respond)
                </li>
                <li>
                  Enter Runner No(s) and press <span class="font-mono text-white">Enter</span> to
                  advance to Stake, then <span class="font-mono text-white">Enter</span> to place bet
                </li>
              </ul>
            </div>

            <div class="bg-[#081322] border border-slate-700/80 rounded p-3 space-y-1.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                3. Tickets &amp; Ledgers
              </div>
              <p class="text-slate-300">
                Click any ticket for details, press <span class="font-mono text-white">F6</span> to
                search tickets, or <span class="font-mono text-white">F8</span> to view the
                Terminal/Client Ledger.
              </p>
            </div>
          </div>

          <div class="bg-[#132b4a] px-4 py-2.5 border-t border-slate-700 flex justify-end">
            <button
              type="button"
              (click)="close.emit()"
              class="px-4 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
            >
              Got It, Start Terminal
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class InstructionsModalComponent {
  @Input() open = false;
  @Output() close = new EventEmitter<void>();
}
