import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PhonePage } from './phone.page';
import { OtpPage } from './otp.page';

const routes: Routes = [
  { path: '', redirectTo: 'phone', pathMatch: 'full' },
  { path: 'phone', component: PhonePage },
  { path: 'otp', component: OtpPage },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
