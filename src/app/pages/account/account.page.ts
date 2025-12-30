import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonList, IonIcon, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, personCircleOutline, cardOutline, notificationsOutline, logOutOutline } from 'ionicons/icons';
import { Router } from '@angular/router';
import { StateService } from '../../services/state.service';

@Component({
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonList, IonIcon, IonButton],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Account</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="page">

        <ion-item class="card" lines="none">
          <ion-icon name="person-circle-outline" slot="start"></ion-icon>
          <ion-label>
            <div class="phone">{{ phoneMasked() }}</div>
            <div class="muted">{{ user().phoneNumber || '+98...' }}</div>
          </ion-label>
        </ion-item>

        <ion-list class="list" lines="none">
          <ion-item class="row" button (click)="noop()">
            <ion-icon name="card-outline" slot="start"></ion-icon>
            <ion-label>Bank Details</ion-label>
            <ion-icon name="chevron-forward-outline" slot="end"></ion-icon>
          </ion-item>

          <ion-item class="bankBox" lines="none">
            <ion-label class="bankIban">{{ user().bankAccount }}</ion-label>
          </ion-item>

          <ion-item class="row" button (click)="noop()">
            <ion-icon name="notifications-outline" slot="start"></ion-icon>
            <ion-label>Notifications</ion-label>
            <ion-icon name="chevron-forward-outline" slot="end"></ion-icon>
          </ion-item>

          <ion-item class="row danger" button (click)="signOut()">
            <ion-icon name="log-out-outline" slot="start"></ion-icon>
            <ion-label>Sign Out</ion-label>
          </ion-item>
        </ion-list>

      </div>
    </ion-content>
  `,
  styles: [`
    .page{ max-width: 480px; margin:0 auto; padding: 14px 14px 24px; }
    .muted{ color:#7a8699; }
    .card{
      border-radius: 14px;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 14px 30px rgba(0,0,0,0.08);
      --background:#fff;
      margin-bottom: 12px;
    }
    .phone{ font-weight: 900; font-size: 18px; }
    .list{ background: transparent; }
    .row{
      border-radius: 12px;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 10px 22px rgba(0,0,0,0.06);
      --background:#fff;
      margin-bottom: 10px;
    }
    .bankBox{
      border-radius: 12px;
      border: 1px solid rgba(0,0,0,0.06);
      --background:#f8fafc;
      margin: -6px 0 10px;
    }
    .bankIban{
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      letter-spacing: .6px;
    }
    .danger{ --color: #e11d48; }
  `],
})
export class AccountPage {
  user = this.state.user;

  constructor(private state: StateService, private router: Router) {
    addIcons({ chevronForwardOutline, personCircleOutline, cardOutline, notificationsOutline, logOutOutline });
  }

  phoneMasked() {
    const p = this.user().phoneNumber || '';
    if (!p) return '—';
    // ساده: 4-4-باقی
    const digits = p.replace(/\s+/g,'');
    return `${digits.slice(0,4)} ${digits.slice(4,8)} ${digits.slice(8)}`;
  }

  noop() {}

  signOut() {
    this.state.signOut();
    this.router.navigateByUrl('/auth/phone');
  }
}
