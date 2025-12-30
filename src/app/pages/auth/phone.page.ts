import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-phone',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Feegift</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="page">
        <h1>Continue</h1>
        <p class="muted">Enter your mobile number</p>

        <ion-item class="inputCard" lines="none">
          <ion-label class="prefix" slot="start">+98</ion-label>
          <ion-input
            inputmode="tel"
            placeholder="9123456789"
            [(ngModel)]="phone"
          ></ion-input>
        </ion-item>

        <ion-button expand="block" class="primaryBtn" (click)="sendCode()" [disabled]="!canSend()">
          Send Verification Code
        </ion-button>

        <p class="tiny muted footer">Your reward is guaranteed and claimable</p>
      </div>
    </ion-content>
  `,
  styles: [`
    .page{ max-width:420px; margin:0 auto; padding:24px 18px; display:flex; flex-direction:column; min-height:calc(100vh - 56px); }
    h1{ margin:22px 0 6px; font-size:28px; font-weight:800; color:#1f2a37; }
    .muted{ color:#7a8699; }
    .tiny{ font-size:12px; }
    .inputCard{ margin-top:18px; border-radius:12px; box-shadow:0 10px 30px rgba(0,0,0,0.08); border:1px solid rgba(0,0,0,0.06); --background:#fff; }
    .prefix{ font-weight:700; color:#2b3648; margin-inline-end:8px; }
    .primaryBtn{ margin-top:14px; --border-radius:12px; height:48px; }
    .footer{ margin-top:auto; text-align:center; padding:18px 0 8px; }
  `],
})
export class PhonePage {
  phone = '';

  constructor(private router: Router, private state: StateService) {}

  canSend() {
    const p = (this.phone || '').replace(/\D/g, '');
    return p.length >= 9 && p.length <= 10;
  }

  sendCode() {
    const p = (this.phone || '').replace(/\D/g, '');
    const full = `+98${p}`;
    this.state.setPhone(full);
    this.router.navigateByUrl('/auth/otp');
  }
}
