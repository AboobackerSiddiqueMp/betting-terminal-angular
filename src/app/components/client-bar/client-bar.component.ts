import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Client } from '../../models/client.model';

/**
 * Client Account card: handles optional Client Login (F2) and displays logged-in client details.
 */
@Component({
  selector: 'app-client-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <article class="bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden">
      <header class="flex items-center justify-between px-gutter-lg py-gutter-sm bg-surface-container border-b border-outline-variant">
        <div class="flex items-center gap-gutter-sm">
          <h2 class="font-label text-label-md text-on-surface-variant uppercase">CLIENT ACCOUNT</h2>
          <span class="px-gutter-xs py-gutter-xs bg-surface-container-high border border-outline-variant rounded-xs font-mono text-mono-sm text-on-surface-variant">
            [F2]
          </span>
        </div>
        @if (client) {
          <button
            type="button"
            (click)="logout.emit()"
            class="inline-flex items-center justify-center px-gutter-md py-gutter-xs bg-surface-container-high text-on-surface rounded-sm border border-outline-variant transition-colors hover:border-primary hover:bg-surface-container-highest"
          >
            <span class="font-label text-label-md">Sign Out</span>
          </button>
        } @else {
          <span class="font-mono text-mono-sm text-outline uppercase">Anonymous Mode</span>
        }
      </header>

      @if (!client) {
        <div class="px-gutter-lg py-gutter-md bg-surface-container-lowest">
          <div class="flex flex-wrap items-center gap-gutter-sm">
            <input
              #clientIdInput
              type="text"
              [(ngModel)]="clientId"
              (keydown.enter)="onClientIdEnter()"
              placeholder="Client ID"
              class="flex-1 min-w-[100px] bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-xs font-mono text-mono-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary"
            />
            <input
              #pinInput
              type="password"
              [(ngModel)]="pin"
              (keydown.enter)="onPinEnter()"
              placeholder="PIN"
              class="w-24 bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-xs font-mono text-mono-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary"
            />
            <button
              type="button"
              (click)="submitLogin()"
              class="px-gutter-lg py-gutter-xs rounded-sm bg-primary-container hover:bg-primary text-on-primary-container font-label text-label-md transition-colors"
            >
              Login
            </button>
          </div>
          @if (loginError) {
            <div class="mt-gutter-xs font-mono text-mono-sm text-error">{{ loginError }}</div>
          }
        </div>
      } @else {
        <div class="px-gutter-lg py-gutter-md grid grid-cols-3 gap-gutter-md items-center bg-surface-container-lowest">
          <div class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-outline uppercase">CLIENT ID</span>
            <span class="font-mono text-mono-md text-tertiary tabular-nums">{{ client.clientId }}</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-outline uppercase">NAME</span>
            <span class="font-headline text-title-sm text-on-surface truncate">{{ client.clientName }}</span>
          </div>
          <div class="flex flex-col gap-gutter-xs text-right">
            <span class="font-label text-label-sm text-outline uppercase">BALANCE</span>
            <span class="font-mono text-mono-md text-secondary tabular-nums">
              {{ client.balance | currency: 'USD':'symbol':'1.2-2' }}
            </span>
          </div>
        </div>
      }
    </article>
  `,
})
export class ClientBarComponent {
  @Input() client: Client | null = null;
  @Input() loginError: string | null = null;

  @Output() loginAttempt = new EventEmitter<{ clientId: string; pin: string }>();
  @Output() logout = new EventEmitter<void>();

  @ViewChild('clientIdInput') clientIdInput?: ElementRef<HTMLInputElement>;
  @ViewChild('pinInput') pinInput?: ElementRef<HTMLInputElement>;

  clientId = 'C101';
  pin = '1234';

  focusClientId(): void {
    setTimeout(() => {
      this.clientIdInput?.nativeElement.focus();
      this.clientIdInput?.nativeElement.select();
    });
  }

  onClientIdEnter(): void {
    this.pinInput?.nativeElement.focus();
  }

  onPinEnter(): void {
    this.submitLogin();
  }

  submitLogin(): void {
    if (!this.clientId.trim() || !this.pin.trim()) return;
    this.loginAttempt.emit({ clientId: this.clientId, pin: this.pin });
  }
}
