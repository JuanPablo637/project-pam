import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';


@Component({
  selector: 'app-service-detail-modal',
  templateUrl: './service-detail-modal.component.html',
  styleUrls: ['./service-detail-modal.component.scss'],
  standalone: false,
})
export class ServiceDetailModalComponent  implements OnInit {

  constructor(

    private modalCtrl: ModalController,
    private router: Router



  ) { }

  ngOnInit() {}


  @Input() service: any;


  closeModal() {
    this.modalCtrl.dismiss();
  }

  async reserveService() {
    await this.modalCtrl.dismiss();

    this.router.navigate(['/tabs/search'], {
      queryParams: {
        category: this.service.name
      }
    });
  }


}
