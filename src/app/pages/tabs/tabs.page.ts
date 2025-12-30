import { Component } from '@angular/core';

@Component({
  selector: 'app-tabs',
  template: `
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>

      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="wallet" [routerLink]="['/tabs/wallet']">
          <ion-icon name="wallet-outline"></ion-icon>
          <ion-label>Wallet</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="account" [routerLink]="['/tabs/account']">
          <ion-icon name="person-outline"></ion-icon>
          <ion-label>Account</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
})
export class TabsPage {}
