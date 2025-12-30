import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { TabsRoutingModule } from './tabs-routing.module';
import { TabsPage } from './tabs.page';
import { WalletPage } from '../wallet/wallet.page';
import { AccountPage } from '../account/account.page';

@NgModule({
  declarations: [
    TabsPage,
    WalletPage,
    AccountPage
  ],
  imports: [
    CommonModule,
    IonicModule,
    TabsRoutingModule
  ],
})
export class TabsModule {}
