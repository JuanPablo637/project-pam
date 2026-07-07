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

  category: string = '';
  searchText: string = '';
  filteredServices: any[] = [];

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private utilsSvc: UtilsService
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.activatedRoute.queryParams.subscribe(params => {

      this.category = params['category'] || '';

      this.filterServices();

    });
  }

  filterServices() {
    const text = this.searchText.toLowerCase().trim();

    let baseServices = this.services;

    // Si viene desde una categoría, primero filtra por categoría
    if (this.category && this.category.trim() !== '') {
      baseServices = this.services.filter(
        service => service.category === this.category
      );
    }

    // Si no hay texto en el buscador, muestra los servicios según categoría
    if (!text) {
      this.filteredServices = baseServices;
      return;
    }

    // Si hay texto, busca servicios relacionados
    this.filteredServices = baseServices.filter(service =>
      service.name.toLowerCase().includes(text) ||
      service.category.toLowerCase().includes(text) ||
      service.description.toLowerCase().includes(text) ||
      service.unit.toLowerCase().includes(text) ||
      service.tags?.some((tag: string) => tag.toLowerCase().includes(text))
    );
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

  services = [
    // LAVADO
    {
      category: 'Lavado',
      name: 'Lavado al peso',
      price: 5,
      unit: 'kg',
      description: 'Servicio de lavado de ropa diaria por kilo.',
      image: 'assets/img/services/lavado.png',
      tags: ['lavado', 'ropa', 'peso', 'kilo', 'kg']
    },
    {
      category: 'Lavado',
      name: 'Lavado al seco',
      price: 12,
      unit: 'prenda',
      description: 'Ideal para prendas delicadas que requieren limpieza especial.',
      image: 'assets/img/services/lavado-seco.png',
      tags: ['lavado', 'seco', 'prenda', 'delicadas', 'terno', 'saco']
    },
    {
      category: 'Lavado',
      name: 'Lavado y planchado',
      price: 8,
      unit: 'kg',
      description: 'Incluye lavado, secado y planchado básico.',
      image: 'assets/img/services/lavado-planchado.png',
      tags: ['lavado', 'planchado', 'ropa', 'secado', 'kg']
    },
    {
      category: 'Lavado',
      name: 'Edredones e ítems voluminosos',
      price: 25,
      unit: 'unidad',
      description: 'Lavado especial para frazadas, edredones y prendas grandes.',
      image: 'assets/img/services/edredon.png',
      tags: ['edredon', 'edredones', 'frazada', 'frazadas', 'voluminoso', 'grande']
    },
    {
      category: 'Lavado',
      name: 'Lavado de calzado',
      price: 18,
      unit: 'par',
      description: 'Limpieza de zapatillas y calzado lavable.',
      image: 'assets/img/services/calzado.png',
      tags: ['calzado', 'zapatillas', 'zapatos', 'lavado', 'par']
    },

    // SECADO
    {
      category: 'Secado',
      name: 'Secado normal',
      price: 4,
      unit: 'kg',
      description: 'Secado de prendas luego del lavado.',
      image: 'assets/img/services/secado.png',
      tags: ['secado', 'normal', 'ropa', 'prendas', 'kg']
    },
    {
      category: 'Secado',
      name: 'Secado rápido',
      price: 6,
      unit: 'kg',
      description: 'Secado prioritario para prendas urgentes.',
      image: 'assets/img/services/secado-rapido.png',
      tags: ['secado', 'rapido', 'rápido', 'urgente', 'prendas', 'kg']
    },

    // PLANCHADO
    {
      category: 'Planchado',
      name: 'Planchado por prenda',
      price: 3,
      unit: 'prenda',
      description: 'Planchado simple para prendas de uso diario.',
      image: 'assets/img/services/planchado.png',
      tags: ['planchado', 'planchar', 'prenda', 'ropa']
    },
    {
      category: 'Planchado',
      name: 'Planchado de camisas',
      price: 4,
      unit: 'camisa',
      description: 'Planchado cuidadoso de camisas.',
      image: 'assets/img/services/camisa.png',
      tags: ['planchado', 'planchar', 'camisa', 'camisas']
    },
    {
      category: 'Planchado',
      name: 'Planchado de prendas grandes',
      price: 8,
      unit: 'prenda',
      description: 'Planchado de pantalones, casacas, sacos u otras prendas grandes.',
      image: 'assets/img/services/prendas-grandes.png',
      tags: ['planchado', 'prendas grandes', 'pantalones', 'casacas', 'sacos']
    },

    // OTROS
    {
      category: 'Otros',
      name: 'Prendas delicadas',
      price: 15,
      unit: 'prenda',
      description: 'Servicio especial para prendas delicadas.',
      image: 'assets/img/services/prendas-delicadas.png',
      tags: ['prendas', 'delicadas', 'ropa fina', 'especial']
    },
    {
      category: 'Otros',
      name: 'Cortinas',
      price: 20,
      unit: 'unidad',
      description: 'Lavado de cortinas según tamaño y material.',
      image: 'assets/img/services/cortinas.png',
      tags: ['cortinas', 'hogar', 'lavado', 'unidad']
    },
    {
      category: 'Otros',
      name: 'Servicio especial',
      price: 0,
      unit: 'consulta',
      description: 'Servicio personalizado según necesidad del cliente.',
      image: 'assets/img/services/servicio-especial.png',
      tags: ['especial', 'personalizado', 'consulta', 'otros']
    }
  ];

  showAllServices() {
    this.category = '';
    this.searchText = '';
    this.filteredServices = this.services;
  }

}