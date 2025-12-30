import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { AuthRoutingModule } from './auth-routing.module';
import { PhonePage } from './phone.page';
import { OtpPage } from './otp.page';

@NgModule({
  declarations: [PhonePage, OtpPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AuthRoutingModule
  ],
})
export class AuthModule {}
