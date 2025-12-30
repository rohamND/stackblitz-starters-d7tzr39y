import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'auth/phone', pathMatch: 'full' },

  {
    path: 'auth',
    children: [
      {
        path: 'phone',
        loadComponent: () => import('./pages/auth/phone.page').then(m => m.PhonePage),
      },
      {
        path: 'otp',
        loadComponent: () => import('./pages/auth/otp.page').then(m => m.OtpPage),
      },
    ],
  },

  {
    path: 'success',
    loadComponent: () => import('./pages/success/success.page').then(m => m.SuccessPage),
  },

  {
    path: 'redeem',
    loadComponent: () => import('./pages/redeem/redeem.page').then(m => m.RedeemPage),
  },

  {
    path: 'tabs',
    loadComponent: () => import('./pages/tabs/tabs.page').then(m => m.TabsPage),
    children: [
      {
        path: '',
        redirectTo: 'wallet',
        pathMatch: 'full',
      },
      {
        path: 'wallet',
        loadComponent: () => import('./pages/wallet/wallet.page').then(m => m.WalletPage),
      },
      {
        path: 'account',
        loadComponent: () => import('./pages/account/account.page').then(m => m.AccountPage),
      },
    ],
  },

  { path: '**', redirectTo: 'auth/phone' },
];
