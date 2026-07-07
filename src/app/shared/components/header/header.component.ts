import { Component, Input, OnInit } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ThemeService } from 'src/app/services/theme.service';
import { UtilsService } from 'src/app/services/utils.service';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: false

})



export class HeaderComponent implements OnInit {


  @Input() title: string;
  @Input() backButton: string;
  @Input() color: String;
  @Input() centerTitle: boolean;
  @Input() isModal: boolean = false;

  


  darkMode: BehaviorSubject<boolean>;

  constructor(
    private themeSvc: ThemeService,
    private utilsSvc: UtilsService,
     private modalCtrl: ModalController
  ) { }

  ngOnInit() {
    this.darkMode = this.themeSvc.darkMode
  }

  setTheme(darkMode: boolean) {
    this.themeSvc.setTheme(darkMode);
    //this.darkMode = darkMode; 
  }


  dissmissModal() {
    this.utilsSvc.dismissModal()
  }

  
dismissModal() {
  this.modalCtrl.dismiss();

}


}
