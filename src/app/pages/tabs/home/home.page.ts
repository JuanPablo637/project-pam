import { Component, OnInit } from '@angular/core';
import { Task } from 'src/app/models/task.model';
import { User } from 'src/app/models/user.model';
import { FirebaseService } from 'src/app/services/firebase.service';
import { UtilsService } from 'src/app/services/utils.service';
import { AddUpdateTaskComponent } from 'src/app/shared/components/add-update-task/add-update-task.component';
//para que se muestre automaticamente 
import { ChangeDetectorRef } from '@angular/core';
import { ServiceDetailModalComponent } from 'src/app/shared/components/service-detail-modal/service-detail-modal.component';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
  
})
export class HomePage implements OnInit {

  constructor(

  private modalCtrl: ModalController

  ) { }

  ngOnInit() {}

services = [
  {
    name: 'Lavado',
    icon: 'water-outline',
    description: 'Servicio de lavado de ropa al peso, ideal para prendas de uso diario.'
  },
  {
    name: 'Secado',
    icon: 'sunny-outline',
    description: 'Servicio de secado rápido para prendas recién lavadas.'
  },
  {
    name: 'Planchado',
    icon: 'shirt-outline',
    description: 'Servicio de planchado para dejar tus prendas listas para usar.'
  },
  {
    name: 'Otros',
    icon: 'ellipsis-horizontal-outline',
    description: 'Otros servicios como lavado de frazadas, edredones, prendas delicadas y más.'
  }
  
];
  

async openServiceModal(service: any) {
  const modal = await this.modalCtrl.create({
    component: ServiceDetailModalComponent,
    componentProps: {
      service: service
    }
  });

  await modal.present();
}




}
