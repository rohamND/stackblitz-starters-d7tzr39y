import { Injectable, signal } from '@angular/core';
import { UserState, Transaction } from '../models/types';

@Injectable({ providedIn: 'root' })
export class StateService {
  user = signal<UserState>({
    phoneNumber: '',
    balance: 570.0,
    bankAccount: 'IR4501700000012334567',
    transactions: [
      { id: '1', merchant: 'digikala', amount: 80.00, status: 'Claimable', date: '2023-10-01' },
      { id: '2', merchant: 'Snapp! Mart', amount: 55.00, status: 'Claimable', date: '2023-10-02' },
      { id: '3', merchant: 'Gola', amount: 25.00, status: 'Pending', date: '2023-10-03' },
    ],
  });

  setPhone(phone: string) {
    this.user.update(u => ({ ...u, phoneNumber: phone }));
  }

  addReward(amount: number, merchant: string) {
    const tx: Transaction = {
      id: Math.random().toString(36).slice(2, 10),
      merchant,
      amount,
      status: 'Claimable',
      date: new Date().toISOString().split('T')[0],
    };

    this.user.update(u => ({
      ...u,
      balance: +(u.balance + amount).toFixed(2),
      transactions: [tx, ...u.transactions],
    }));

    return tx;
  }

  signOut() {
    this.user.set({
      phoneNumber: '',
      balance: 570.0,
      bankAccount: 'IR4501700000012334567',
      transactions: this.user().transactions,
    });
  }
}
