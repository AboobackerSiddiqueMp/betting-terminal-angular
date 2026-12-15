import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseBet, Pick4Bet, TrifectaBet, WinBet } from '../../models/bet.model';
import { MarketType, Race } from '../../models/meeting.model';

/**
 * Center column betting desk: Markets (W/T/F4), Races (1-5), Selection inputs, and Stake entry.
 */
@Component({
  selector: 'app-betting-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex flex-col gap-gutter-md flex-1">
      <!-- MARKETS -->
      <article class="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 class="font-label text-label-md text-tertiary uppercase">MARKETS</h2>
          <span class="font-mono text-mono-sm text-outline">Shortcuts: W · T · F4</span>
        </header>
        <div class="grid grid-cols-3 gap-gutter-sm">
          @for (m of markets; track m.type) {
            <button
              type="button"
              (click)="selectMarket(m.type)"
              [ngClass]="
                selectedMarket === m.type
                  ? 'border-primary bg-surface-container-high'
                  : 'border-outline-variant bg-surface-container hover:border-primary hover:bg-surface-container-high'
              "
              class="border rounded-md px-gutter-md py-gutter-md flex items-center justify-center gap-gutter-sm transition-colors"
            >
              <span class="font-headline text-label-lg text-on-surface">{{ m.type }}</span>
              <kbd class="px-gutter-sm py-gutter-xs bg-surface-container-highest border border-outline-variant rounded-xs font-mono text-mono-sm text-on-surface-variant">
                {{ m.shortcut }}
              </kbd>
            </button>
          }
        </div>
      </article>

      <!-- RACES -->
      <article class="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 class="font-label text-label-md text-tertiary uppercase">RACES</h2>
          <span class="font-mono text-mono-sm text-outline">Shortcuts: Keys 1–5</span>
        </header>
        <div class="grid grid-cols-5 gap-gutter-sm">
          @for (race of races; track race.raceNumber) {
            <button
              type="button"
              [disabled]="!isRaceEnabled(race)"
              (click)="selectRace(race.raceNumber)"
              [ngClass]="{
                'border-primary bg-primary-container text-on-primary-container': selectedRace === race.raceNumber,
                'border-outline-variant bg-surface-container text-on-surface hover:border-primary hover:bg-surface-container-high cursor-pointer':
                  isRaceEnabled(race) && selectedRace !== race.raceNumber,
                'border-outline-variant bg-surface-container text-outline opacity-60 cursor-not-allowed':
                  !isRaceEnabled(race)
              }"
              class="px-gutter-sm py-gutter-sm border rounded-md font-headline text-title-sm transition-colors"
            >
              Race {{ race.raceNumber }}
            </button>
          }
        </div>
      </article>

      <!-- SELECTION AREA -->
      <article class="flex-1 bg-surface-container-low border border-outline-variant rounded-lg flex flex-col min-h-[280px]">
        <header class="px-gutter-lg py-gutter-sm bg-surface-container border-b border-outline-variant flex items-center justify-between">
          <h2 class="font-label text-label-md text-on-surface uppercase">SELECTION AREA</h2>
          @if (selectedMarket) {
            <span class="px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container rounded-xs font-mono text-mono-sm">
              {{ selectedRace ? selectedMarket + ' · Race ' + selectedRace : selectedMarket }}
            </span>
          }
        </header>

        <div class="flex-1 flex flex-col justify-between p-gutter-lg">
          @if (!selectedMarket) {
            <div class="flex-1 flex items-center justify-center text-center">
              <p class="font-body text-body-md text-on-surface-variant">
                Select a market (<span class="font-mono text-mono-sm text-tertiary">W</span>,
                <span class="font-mono text-mono-sm text-tertiary">T</span>, or
                <span class="font-mono text-mono-sm text-tertiary">F4</span>) to begin.
              </p>
            </div>
          } @else if (!selectedRace) {
            <div class="flex-1 flex items-center justify-center text-center">
              <p class="font-body text-body-md text-on-surface-variant">
                Market <span class="font-mono text-primary">{{ selectedMarket }}</span> selected.
                Choose an enabled race (<span class="font-mono text-tertiary">1–5</span>) to continue.
              </p>
            </div>
          } @else {
            <div class="space-y-gutter-md">
              @for (label of selectionLabels; track $index) {
                <div class="flex items-center gap-gutter-md">
                  <label class="w-24 font-label text-label-md text-on-surface-variant uppercase">
                    {{ label }}
                  </label>
                  <input
                    #selectionInput
                    type="number"
                    min="1"
                    [(ngModel)]="selectionValues[$index]"
                    (keydown.enter)="onSelectionEnter($index)"
                    placeholder="Runner No"
                    class="flex-1 bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary"
                  />
                </div>
              }
            </div>

            <div class="pt-gutter-md mt-gutter-md border-t border-outline-variant flex items-center gap-gutter-md">
              <label class="w-24 font-label text-label-md text-tertiary uppercase">Stake ($)</label>
              <input
                #stakeInput
                type="number"
                min="1"
                step="1"
                [(ngModel)]="stake"
                (keydown.enter)="onStakeEnter()"
                placeholder="Enter Stake"
                class="flex-1 bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface placeholder-outline focus:outline-none focus:border-secondary"
              />
              <button
                type="button"
                (click)="onStakeEnter()"
                class="px-gutter-lg py-gutter-sm rounded-sm bg-secondary-container hover:bg-secondary text-on-secondary-container font-label text-label-md transition-colors"
              >
                Place Bet
              </button>
            </div>
          }
        </div>
      </article>
    </div>
  `,
})
export class BettingPanelComponent {
  @Input() races: Race[] = [];
  @Output() betSubmitted = new EventEmitter<BaseBet>();
  @Output() validationError = new EventEmitter<string>();

  @ViewChildren('selectionInput') selectionInputs?: QueryList<ElementRef<HTMLInputElement>>;
  @ViewChild('stakeInput') stakeInput?: ElementRef<HTMLInputElement>;

  readonly markets: { type: MarketType; shortcut: string }[] = [
    { type: 'WIN', shortcut: 'W' },
    { type: 'TRIFECTA', shortcut: 'T' },
    { type: 'PICK 4', shortcut: 'F4' },
  ];

  selectedMarket: MarketType | null = null;
  selectedRace: number | null = null;
  selectionValues: (number | null)[] = [];
  stake: number | null = null;

  get selectionLabels(): string[] {
    if (!this.selectedMarket || !this.selectedRace) return [];
    if (this.selectedMarket === 'WIN') return ['Runners'];
    if (this.selectedMarket === 'TRIFECTA') return ['Runner 1', 'Runner 2', 'Runner 3'];
    return [
      `Race ${this.selectedRace}`,
      `Race ${this.selectedRace + 1}`,
      `Race ${this.selectedRace + 2}`,
      `Race ${this.selectedRace + 3}`,
    ];
  }

  selectMarket(market: MarketType): void {
    this.selectedMarket = market;
    this.selectedRace = null;
    this.selectionValues = [];
    this.stake = null;
  }

  isRaceEnabled(race: Race): boolean {
    if (!this.selectedMarket) return false;
    return race.supportedMarkets.includes(this.selectedMarket);
  }

  selectRace(raceNumber: number): void {
    const race = this.races.find((r) => r.raceNumber === raceNumber);
    if (!race || !this.isRaceEnabled(race)) return;

    this.selectedRace = raceNumber;
    const count =
      this.selectedMarket === 'WIN' ? 1 : this.selectedMarket === 'TRIFECTA' ? 3 : 4;
    this.selectionValues = Array(count).fill(null);
    this.stake = null;

    setTimeout(() => {
      this.selectionInputs?.first?.nativeElement.focus();
    });
  }

  onSelectionEnter(index: number): void {
    if (!this.selectedMarket || !this.selectedRace) return;

    const raw = this.selectionValues[index];
    const runnerNo = Number(raw);
    if (!raw || isNaN(runnerNo)) {
      this.validationError.emit('Please enter a valid Runner No.');
      return;
    }

    const targetRaceNo =
      this.selectedMarket === 'PICK 4' ? this.selectedRace + index : this.selectedRace;
    const race = this.races.find((r) => r.raceNumber === targetRaceNo);
    const exists = race?.runners.some((r) => r.runnerNo === runnerNo);

    if (!exists) {
      this.validationError.emit(`Runner #${runnerNo} does not exist in Race ${targetRaceNo}.`);
      return;
    }

    if (this.selectedMarket === 'TRIFECTA') {
      const earlier = this.selectionValues.slice(0, index).map(Number);
      if (earlier.includes(runnerNo)) {
        this.validationError.emit(`Runner #${runnerNo} cannot be entered twice in a Trifecta.`);
        return;
      }
    }

    const inputs = this.selectionInputs?.toArray() ?? [];
    if (index < inputs.length - 1) {
      inputs[index + 1].nativeElement.focus();
    } else {
      this.stakeInput?.nativeElement.focus();
    }
  }

  onStakeEnter(): void {
    if (!this.selectedMarket || !this.selectedRace) return;

    const nums = this.selectionValues.map((v) => Number(v));
    if (nums.some((n) => !n || isNaN(n))) {
      this.validationError.emit('Please complete all runner selections before placing the bet.');
      return;
    }

    const stakeVal = Number(this.stake);
    if (!stakeVal || isNaN(stakeVal) || stakeVal <= 0) {
      this.validationError.emit('Stake must be greater than 0.');
      return;
    }

    let bet: BaseBet;
    if (this.selectedMarket === 'WIN') {
      bet = new WinBet(this.selectedRace, nums, stakeVal);
    } else if (this.selectedMarket === 'TRIFECTA') {
      bet = new TrifectaBet(this.selectedRace, nums, stakeVal);
    } else {
      bet = new Pick4Bet(this.selectedRace, nums, stakeVal);
    }

    this.betSubmitted.emit(bet);
  }

  resetSelectionArea(): void {
    this.selectedRace = null;
    this.selectionValues = [];
    this.stake = null;
  }
}
