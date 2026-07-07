import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WelcomeLoginPageRoutingModule } from './welcome-login-routing.module';

import { WelcomeLoginPage } from './welcome-login.page';
import { SharedModule } from 'src/app/shared/shared-module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WelcomeLoginPageRoutingModule,
    SharedModule
    
  ],
  declarations: [WelcomeLoginPage]
})
export class WelcomeLoginPageModule {}
