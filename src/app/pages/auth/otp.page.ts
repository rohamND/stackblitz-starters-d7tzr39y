import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-otp',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/auth/phone"></ion-back-button>
        </ion-buttons>
        <ion-title>Feegift</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="page">
        <h1>Verify your number</h1>
        <p class="muted">We sent a code to<br><b>{{ state.user().phoneNumber || '+98...' }}</b></p>

        <div class="otpRow">
          <input class="otp" maxlength="1" (input)="onDigit($event,0)" />
          <input class="otp" maxlength="1" (input)="onDigit($event,1)" />
          <input class="otp" maxlength="1" (input)="onDigit($event,2)" />
          <input class="otp" maxlength="1" (input)="onDigit($event,3)" />
          <input class="otp" maxlength="1" (input)="onDigit($event,4)" />
          <input class="otp" maxlength="1" (input)="onDigit($event,5)" />
        </div>

        <ion-button expand="block" class="primaryBtn" (click)="verify()" [disabled]="code.length !== 6">
          Verify
        </ion-button>
      </div>
    </ion-content>
  `,
  styles: [`
    .page{ max-width:420px; margin:0 auto; padding:24px 18px; }
    h1{ margin:22px 0 6px; font-size:22px; font-weight:800; color:#1f2a37; }
    .muted{ color:#7a8699; }
    .otpRow{ display:flex; gap:8px; margin:18px 0 10px; }
    .otp{ width:44px; height:54px; border-radius:12px; border:1px solid rgba(0,0,0,0.10); text-align:center; font-size:20px; box-shadow:0 10px 25px rgba(0,0,0,0.06); outline:none; }
    .otp:focus{ border-color: var(--ion-color-primary); }
    .primaryBtn{ --border-radius:12px; height:48px; margin-top: 8px; }
  `],
})
export class OtpPage {
  code = '';
  private digits = ['', '', '', '', '', ''];

  constructor(public state: StateService, private router: Router) {}

  onDigit(ev: any, idx: number) {
    const v = (ev?.target?.value || '').toString().replace(/\D/g, '').slice(0, 1);
    ev.target.value = v;
    this.digits[idx] = v;
    this.code = this.digits.join('');
    if (v && ev.target.nextElementSibling) ev.target.nextElementSibling.focus();
  }

  verify() {
    // mock accept
    this.router.navigateByUrl('/tabs/wallet');
  }
}
