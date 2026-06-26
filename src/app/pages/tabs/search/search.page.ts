import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { UtilsService } from 'src/app/services/utils.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false,
})
export class SearchPage implements OnInit {
  constructor(

    private activatedRoute: ActivatedRoute,
    private router: Router,
    private utilsSvc: UtilsService

  ) { }

  ngOnInit() { }


  ionViewWillEnter() {
    this.activatedRoute.queryParams.subscribe(params => {

      this.category = params['category'] || '';

      if (this.category && this.category.trim() !== '') {
        this.filteredServices = this.services.filter(
          service => service.category === this.category
        );
      } else {
        this.filteredServices = this.services;
      }

    });
  }

  selectService(service: any) {


    this.utilsSvc.presentLoading({
      message: 'Preparando pedido...',
      duration: 500,
    });


    setTimeout(() => {
      this.router.navigate(['/tabs/add-order'], {
        queryParams: {
          category: service.category,
          name: service.name,
          price: service.price,
          unit: service.unit,
          description: service.description
        }
      });
    }, 500);
  }





  category: string = '';
  filteredServices: any[] = [];

  services = [
    // LAVADO
    {
      category: 'Lavado',
      name: 'Lavado al peso',
      price: 5,
      unit: 'kg',
      description: 'Servicio de lavado de ropa diaria por kilo.'
    },
    {
      category: 'Lavado',
      name: 'Lavado al seco',
      price: 12,
      unit: 'prenda',
      description: 'Ideal para prendas delicadas que requieren limpieza especial.'
    },
    {
      category: 'Lavado',
      name: 'Lavado y planchado',
      price: 8,
      unit: 'kg',
      description: 'Incluye lavado, secado y planchado básico.'
    },
    {
      category: 'Lavado',
      name: 'Edredones e ítems voluminosos',
      price: 25,
      unit: 'unidad',
      description: 'Lavado especial para frazadas, edredones y prendas grandes.'
    },
    {
      category: 'Lavado',
      name: 'Lavado de calzado',
      price: 18,
      unit: 'par',
      description: 'Limpieza de zapatillas y calzado lavable.'
    },

    // SECADO
    {
      category: 'Secado',
      name: 'Secado normal',
      price: 4,
      unit: 'kg',
      description: 'Secado de prendas luego del lavado.'
    },
    {
      category: 'Secado',
      name: 'Secado rápido',
      price: 6,
      unit: 'kg',
      description: 'Secado prioritario para prendas urgentes.'
    },

    // PLANCHADO
    {
      category: 'Planchado',
      name: 'Planchado por prenda',
      price: 3,
      unit: 'prenda',
      description: 'Planchado simple para prendas de uso diario.'
    },
    {
      category: 'Planchado',
      name: 'Planchado de camisas',
      price: 4,
      unit: 'camisa',
      description: 'Planchado cuidadoso de camisas.'
    },
    {
      category: 'Planchado',
      name: 'Planchado de prendas grandes',
      price: 8,
      unit: 'prenda',
      description: 'Planchado de pantalones, casacas, sacos u otras prendas grandes.'
    },

    // OTROS
    {
      category: 'Otros',
      name: 'Prendas delicadas',
      price: 15,
      unit: 'prenda',
      description: 'Servicio especial para prendas delicadas.'
    },
    {
      category: 'Otros',
      name: 'Cortinas',
      price: 20,
      unit: 'unidad',
      description: 'Lavado de cortinas según tamaño y material.'
    },
    {
      category: 'Otros',
      name: 'Servicio especial',
      price: 0,
      unit: 'consulta',
      description: 'Servicio personalizado según necesidad del cliente.'
    }
  ];

  showAllServices() {
    this.category = '';
    this.filteredServices = this.services;
  }















}
