export interface Order {

  id?: string;

  // Servicio seleccionado
  serviceName: string;
  category: string;

  // Precios
  price: number;
  unit: string;

  // Operación
  weight: number;
  total: number;

  // Cronograma
  pickupDate: string;
  deliveryDate: string;
  hour: string;

  // Extras
  details?: string;

  // Estado del pedido (clave para tu BI)
  status: 'Pendiente' | 'En proceso' | 'Listo' | 'Entregado' | 'Cancelado';

  // Auditoría
  createdAt: any;

  // Usuario (importante para historial)
  userId: string;

}