import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, IonContent, IonButton],
  template: `
    <ion-content [fullscreen]="true">
      <div class="wrap">
        <div class="card">
          <div class="brand">361°</div>
          <h1>Congratulations!</h1>
          <p class="muted">You received <b>{{ amount() }}</b> cashback from 361°.</p>

          <div class="big">{{ amount() }}</div>
          <div class="small">Toman</div>

          <div class="check">✓</div>

          <ion-button expand="block" class="go" (click)="goWallet()">Go to Wallet</ion-button>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .wrap{
      min-height: 100vh;
      display:flex; align-items:center; justify-content:center;
      padding: 16px;
      background: radial-gradient(circle at 50% 20%, #ffcf6a 0%, #f39c12 35%, #f8e6b3 100%);
    }
    .card{
      width: min(420px, 100%);
      border-radius: 18px;
      padding: 22px 18px;
      background: rgba(255,255,255,0.92);
      box-shadow: 0 20px 60px rgba(0,0,0,0.25);
      text-align:center;
      border: 1px solid rgba(0,0,0,0.08);
    }
    .brand{ font-weight: 900; font-size: 28px; color:#fff; text-shadow: 0 2px 10px rgba(0,0,0,0.25); margin-bottom: 6px; }
    h1{ margin: 0; font-size: 24px; font-weight: 1000; color:#3b2f1b; }
    .muted{ color:#6b7280; margin-top: 10px; }
    .big{ font-size: 44px; font-weight: 1000; margin-top: 14px; color:#1f2937; }
    .small{ font-weight: 900; color:#3b2f1b; margin-top: -6px; }
    .check{
      width: 68px; height: 68px; border-radius: 999px;
      display:flex; align-items:center; justify-content:center;
      margin: 16px auto 10px;
      background: #4ade80;
      color: #fff;
      font-size: 34px;
      font-weight: 1000;
      box-shadow: 0 18px 40px rgba(16,185,129,0.35);
    }
    .go{
      --border-radius: 12px;
      height: 48px;
      --background: #f59e0b;
      --color: #1a1a1a;
      font-weight: 1000;
      margin-top: 6px;
    }
  `],
})
export class SuccessPage {
  amount = signal<number>(100.00);

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    const a = (nav?.extras?.state as any)?.amount ?? history.state?.amount;
    if (typeof a === 'number') this.amount.set(+a.toFixed(2));
  }

  goWallet() {
    this.router.navigateByUrl('/tabs/wallet');
  }
}
