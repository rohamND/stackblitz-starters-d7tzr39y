import { Component, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonItem, IonLabel,
  IonList, IonAvatar
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { StateService } from '../../services/state.service';

@Component({
  standalone: true,
  imports: [CommonModule, CurrencyPipe, IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonItem, IonLabel, IonList, IonAvatar],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Wallet</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="page">

        <div class="balanceCard">
          <div class="row">
            <div>
              <div class="muted">Available Balance</div>
              <div class="balance">{{ balanceText() }}</div>
              <div class="tiny muted">Total, {{ totalText() }}</div>
            </div>
            <div class="lock">🔒</div>
          </div>
          <ion-button expand="block" class="withdrawBtn" (click)="goRedeem()">Withdraw</ion-button>
        </div>

        <ion-list class="txList" lines="none">
          <ion-item class="txItem" *ngFor="let t of user().transactions">
            <ion-avatar slot="start" class="txAvatar">
              <div class="avatarFallback">{{ t.merchant.slice(0,1).toUpperCase() }}</div>
            </ion-avatar>
            <ion-label>
              <div class="txTitle">{{ t.merchant }}</div>
              <div class="txSub muted">{{ t.merchant }}</div>
            </ion-label>
            <div class="txRight">
              <div class="txAmount">{{ t.amount | currency:'USD':'symbol':'1.2-2' }}</div>
              <div class="txStatus muted">{{ t.status }}</div>
            </div>
          </ion-item>
        </ion-list>

        <button class="addCapsule" (click)="goRedeem()">+ Add another capsule</button>

      </div>
    </ion-content>
  `,
  styles: [`
    .page{ max-width: 480px; margin:0 auto; padding: 14px 14px 24px; }
    .balanceCard{
      border-radius: 14px;
      padding: 14px;
      background: linear-gradient(180deg, #f2f7ff 0%, #ffffff 100%);
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 14px 30px rgba(0,0,0,0.08);
      margin-bottom: 12px;
    }
    .row{ display:flex; justify-content:space-between; gap:10px; align-items:flex-start; }
    .muted{ color:#7a8699; }
    .tiny{ font-size: 12px; }
    .balance{ font-size: 28px; font-weight: 900; margin-top: 2px; }
    .lock{ font-size: 20px; opacity: .7; margin-top: 4px; }
    .withdrawBtn{
      margin-top: 12px;
      --border-radius: 12px;
      height: 46px;
      --background: #f4b11e;
      --color: #1a1a1a;
      font-weight: 800;
    }
    .txList{ background: transparent; }
    .txItem{
      border-radius: 12px;
      margin-bottom: 10px;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 10px 22px rgba(0,0,0,0.06);
      --background: #fff;
    }
    .txAvatar{
      width: 40px; height: 40px;
      border-radius: 10px;
      overflow: hidden;
      background: #f3f4f6;
      display:flex; align-items:center; justify-content:center;
    }
    .avatarFallback{ font-weight: 900; color:#334155; }
    .txTitle{ font-weight: 800; color:#1f2a37; }
    .txSub{ font-size: 12px; margin-top: 2px; }
    .txRight{ text-align: end; }
    .txAmount{ font-weight: 900; }
    .txStatus{ font-size: 12px; margin-top: 2px; }
    .addCapsule{
      width:100%;
      background: transparent;
      border: none;
      color: #2f7edb;
      font-weight: 800;
      padding: 10px 0 0;
      cursor:pointer;
    }
  `],
})
export class WalletPage {
  user = this.state.user;
  balanceText = computed(() => `$${this.state.user().balance.toFixed(2)}`);
  totalText = computed(() => `$${(this.state.user().balance + 9).toFixed(2)}`); // mock “Total”

  constructor(private state: StateService, private router: Router) {}

  goRedeem() {
    this.router.navigateByUrl('/redeem');
  }
}
