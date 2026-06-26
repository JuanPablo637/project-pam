import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FirebaseService } from 'src/app/services/firebase.service';
import { Order } from 'src/app/models/order.model';
import { UtilsService } from 'src/app/services/utils.service';
import { firstValueFrom } from 'rxjs';
@Component({
  selector: 'app-add-order',
  templateUrl: './add-order.page.html',
  styleUrls: ['./add-order.page.scss'],
  standalone: false,
})
export class AddOrderPage implements OnInit {

  selectedService: any = null;

  selectedCategory: string = '';
  weight: number | null = null;
  pickupDate: string = '';
  deliveryDate: string = '';
  hour: string = '';
  details: string = '';
  showMore: boolean = false;
  total: number = 0;
  backToSearch: string = '/tabs/search';

  isSubmitting: boolean = false;

  constructor(
    private activatedRoute: ActivatedRoute,
    private firebaseSvc: FirebaseService,
    private router: Router,
    private utilsSvc: UtilsService
  ) {}

  // 🔵 CARGA SERVICIO DESDE SEARCH
  ngOnInit() {

    this.activatedRoute.queryParams.subscribe(params => {

      if (params['name']) {
        this.selectedService = {
          category: params['category'],
          name: params['name'],
          price: Number(params['price']),
          unit: params['unit'],
          description: params['description']
        };

        this.selectedCategory = this.selectedService.category;
        this.backToSearch = `/tabs/search?category=${this.selectedCategory}`;
      }

    });

  }

  // 🔵 SELECTS (NO TOCAR - COMO PEDISTE)
  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  selectPickupDate(date: string) {
    this.pickupDate = date;
  }

  selectDeliveryDate(date: string) {
    this.deliveryDate = date;
  }

  selectHour(hour: string) {
    this.hour = hour;
  }

  calculateTotal() {
    if (this.selectedService && this.weight) {
      this.total = this.selectedService.price * this.weight;
    } else {
      this.total = 0;
    }
  }

  // 🔵 LIMPIEZA SOLO DE FORM (NO SELECTS)
  resetFormSafe() {
    this.weight = null;
    this.total = 0;
    this.pickupDate = '';
    this.deliveryDate = '';
    this.hour = '';
    this.details = '';
  }

  // 🔵 CUANDO SALE DE LA PÁGINA
  ionViewDidLeave() {
    this.isSubmitting = false;
    this.resetFormSafe();
  }

  // 🔵 CUANDO ENTRA
  ionViewWillEnter() {
    this.isSubmitting = false;
  }

  // 🔥 CONFIRM ORDER FINAL CORREGIDO
  async confirmOrder() {

  if (!this.selectedService || this.isSubmitting) return;

  this.isSubmitting = true;

  this.utilsSvc.presentLoading({
    message: 'Guardando pedido...'
  });

  try {

    // 🔥 FIX REAL AQUÍ
    const user = await firstValueFrom(
      this.firebaseSvc.getAuthState()
    );

    if (!user) {
      this.isSubmitting = false;
      this.utilsSvc.dismissLoading();
      return;
    }

    const order: Order = {
      serviceName: this.selectedService.name,
      category: this.selectedService.category,
      price: this.selectedService.price,
      unit: this.selectedService.unit,
      weight: this.weight,
      total: this.total,
      pickupDate: this.pickupDate,
      deliveryDate: this.deliveryDate,
      hour: this.hour,
      details: this.details || '',
      status: 'Pendiente',
      createdAt: new Date(),
      userId: user.uid
    };

    await this.firebaseSvc.addToSubCollection(
      `users/${user.uid}`,
      'orders',
      order
    );

    this.utilsSvc.dismissLoading();

    this.utilsSvc.presentToast({
      message: 'Pedido registrado correctamente',
      duration: 2000,
      color: 'success',
      icon: 'checkmark-circle-outline'
    });

    this.isSubmitting = false;

    this.resetFormSafe();

    this.router.navigate(['/tabs/history']);

  } catch (error) {

    console.log(error);

    this.isSubmitting = false;
    this.utilsSvc.dismissLoading();

    this.utilsSvc.presentToast({
      message: 'Error al guardar pedido',
      duration: 3000,
      color: 'danger',
      icon: 'alert-circle-outline'
    });

  }

}

canConfirmOrder(): boolean {

  return !!(
    this.selectedService &&
    this.weight &&
    this.pickupDate &&
    this.deliveryDate &&
    this.hour &&
    !this.isSubmitting
  );

}




}