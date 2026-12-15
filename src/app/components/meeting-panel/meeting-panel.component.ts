import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Meeting } from '../../models/meeting.model';

/**
 * Left column of the betting terminal: Event Banner and Race Cards (R1 - R5).
 */
@Component({
  selector: 'app-meeting-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="flex flex-col gap-gutter-md h-full" aria-label="Race Card Schedule">
      <!-- Event Banner -->
      @if (meeting) {
        <header class="bg-surface-container-low border border-outline-variant rounded-lg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
          <div class="flex items-center gap-gutter-md">
            <span class="px-gutter-sm py-gutter-xs bg-tertiary-container text-on-tertiary-container rounded-sm font-mono text-mono-sm uppercase tracking-wider">
              {{ meeting.meetingCode }}
            </span>
            <h1 class="font-headline text-headline-md text-on-surface">
              {{ meeting.meetingName }}
            </h1>
          </div>
          <div class="flex items-center gap-gutter-sm text-on-surface-variant">
            <span class="font-mono text-mono-sm">{{ meeting.venueName }}</span>
            <span class="text-outline" aria-hidden="true">|</span>
            <span class="font-mono text-mono-sm tabular-nums">{{ meeting.meetingDate }}</span>
          </div>
        </header>
      }

      <!-- Race Cards Grid -->
      <div class="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-gutter-md content-start pr-1">
        @if (meeting) {
          @for (race of meeting.races; track race.raceNumber) {
            <article class="bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden flex flex-col">
              <header class="flex items-center justify-between gap-gutter-xs px-gutter-sm py-gutter-sm bg-surface-container border-b border-outline-variant">
                <div class="flex items-center gap-gutter-xs shrink-0">
                  <span class="px-gutter-sm py-gutter-xs bg-tertiary-container text-on-tertiary-container rounded-xs font-mono text-mono-sm">
                    R{{ race.raceNumber }}
                  </span>
                  <h2 class="font-headline text-title-sm text-on-surface whitespace-nowrap">
                    Race {{ race.raceNumber }}
                  </h2>
                  <span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {{ race.startTime }}
                  </span>
                </div>
                <div class="flex items-center gap-gutter-xs shrink-0">
                  @for (m of race.supportedMarkets; track m) {
                    <span class="px-gutter-xs py-gutter-xs bg-surface-container-high border border-outline-variant rounded-xs font-label text-label-sm text-on-surface-variant">
                      {{ m === 'TRIFECTA' ? 'TRI' : m === 'PICK 4' ? 'P4' : m }}
                    </span>
                  }
                </div>
              </header>

              <div class="w-full flex-1">
                <table class="w-full border-collapse text-left">
                  <thead>
                    <tr class="border-b border-outline-variant bg-surface-container-lowest">
                      <th scope="col" class="px-gutter-md py-gutter-xs w-9">
                        <span class="font-label text-label-sm text-outline uppercase">NO</span>
                      </th>
                      <th scope="col" class="px-gutter-xs py-gutter-xs">
                        <span class="font-label text-label-sm text-outline uppercase">RUNNER</span>
                      </th>
                      <th scope="col" class="px-gutter-md py-gutter-xs text-right">
                        <span class="font-label text-label-sm text-outline uppercase">ODDS</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-outline-variant">
                    @for (runner of race.runners; track runner.runnerNo) {
                      <tr class="hover:bg-surface-container transition-colors">
                        <td class="px-gutter-md py-gutter-xs">
                          <span class="font-mono text-mono-sm text-tertiary tabular-nums">
                            {{ runner.runnerNo }}
                          </span>
                        </td>
                        <td class="px-gutter-xs py-gutter-xs">
                          <span class="font-body text-body-sm text-on-surface uppercase truncate block max-w-[140px]" [title]="runner.runnerName">
                            {{ runner.runnerName }}
                          </span>
                        </td>
                        <td class="px-gutter-md py-gutter-xs text-right">
                          <span class="font-mono text-mono-sm text-secondary tabular-nums">
                            {{ runner.odds.toFixed(1) }}
                          </span>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </article>
          }
        }
      </div>
    </section>
  `,
})
export class MeetingPanelComponent {
  @Input() meeting: Meeting | null = null;
}
