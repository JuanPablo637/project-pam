import { Injectable } from '@angular/core';
import { AlertController, LoadingController, ModalController, ModalOptions, ToastController } from '@ionic/angular';
import { AlertOptions, LoadingOptions, ToastOptions } from '@ionic/core';
import { Router } from '@angular/router';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class UtilsService {

  constructor(
    private loadingController: LoadingController,
    private router: Router,
    private toastController: ToastController,
    private alertController: AlertController,
    private modalController: ModalController
  ) { }

  //LOADING

  //PRESENT
  async presentLoading(opts: LoadingOptions) {
    const loading = await this.loadingController.create(opts);
    return await loading.present();
  }

  //DISMISS
  async dismissLoading() {
    return await this.loadingController.dismiss()
  }

  // LOCAL STORAGE

  // SET
  setElementInLocalStorage(key: string, element: any) {
    return localStorage.setItem(key, JSON.stringify(element));
  }
  //GET
  getElementFromLocalStorage(key: string) {
    return JSON.parse(localStorage.getItem(key));
  }

  async presentToast(opts: ToastOptions) {
    const toast = await this.toastController.create(opts);
    toast.present();
  }

  // ROUTER
  routerLink(url: string) {
    return this.router.navigateByUrl(url);
  }
  // ALERT
  async presentAlert(opts: AlertOptions) {
    const alert = await this.alertController.create(opts);
    await alert.present();
  }


  //MODAL

//PRESENT
  async presentModal(opts: ModalOptions) {
    const modal = await this.modalController.create(opts);
    await modal.present();

    const { data } = await modal.onWillDismiss();

    if (data) {
      return data;
    }
  }
//DISMISS
  dismissModal(data?: any) {
    this.modalController.dismiss(data);
  }
//Porcentaje de tareas completadas
  getPercentage(task: Task) {

    let CompletedItems = task.items.filter(item => item.completed).length;
    let TotalItems = task.items.length;
    let percentage = (100 / TotalItems) * CompletedItems;

    return parseInt(percentage.toString());


  }



}