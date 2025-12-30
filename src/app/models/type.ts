export type TxStatus = 'Claimable' | 'Pending';

export interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  status: TxStatus;
  date: string;
  logo?: string;
}

export interface UserState {
  phoneNumber: string;
  balance: number;
  bankAccount: string;
  transactions: Transaction[];
}
