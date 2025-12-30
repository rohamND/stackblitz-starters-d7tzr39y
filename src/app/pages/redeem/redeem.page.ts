import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
  IonItem, IonLabel, IonInput, IonButton
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { StateService } from '../../services/state.service';

@Component({
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonItem, IonLabel, IonInput, IonButton],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/wallet"></ion-back-button>
        </ion-buttons>
        <ion-title>Redeem</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="page">
        <div class="card">
          <h2>Redeem a capsule</h2>

          <ion-item lines="none" class="input">
            <ion-label position="stacked">Merchant</ion-label>
            <ion-input placeholder="digikala" [value]="merchant()" (ionInput)="merchant.set(($any($event).target.value||'').toString())"></ion-input>
          </ion-item>

          <ion-item lines="none" class="input">
            <ion-label position="stacked">Amount</ion-label>
            <ion-input inputmode="decimal" placeholder="100.00" [value]="amount()" (ionInput)="amount.set(($any($event).target.value||'').toString())"></ion-input>
          </ion-item>

          <ion-button expand="block" class="cta" (click)="redeem()" [disabled]="!can()">
            Redeem
          </ion-button>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .page{ max-width:420px; margin:0 auto; padding: 22px 16px; }
    .card{
      border-radius: 16px;
      padding: 16px;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 16px 40px rgba(0,0,0,0.10);
      background: #fff;
    }
    h2{ margin: 0 0 12px; font-size: 18px; font-weight: 900; }
    .input{
      margin-bottom: 10px;
      border-radius: 12px;
      border: 1px solid rgba(0,0,0,0.06);
      --background:#fff;
    }
    .cta{
      margin-top: 8px;
      --border-radius: 12px;
      height: 48px;
      --background: #2f7edb;
      font-weight: 900;
    }
  `],
})
export class RedeemPage {
  merchant = signal('361°');
  amount = signal('100.00');

  constructor(private state: StateService, private router: Router) {}

  can() {
    return this.merchant().trim().length >= 2 && !isNaN(+this.amount()) && +this.amount() > 0;
  }

  redeem() {
    const amt = +this.amount();
    const m = this.merchant().trim();
    this.state.addReward(amt, m);
    this.router.navigateByUrl('/success', { state: { amount: amt } });
  }
}
