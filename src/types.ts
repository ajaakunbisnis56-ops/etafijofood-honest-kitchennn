export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  shortDesc: string;
  image: string;
  video?: string;
  badge: "BEST SELLER" | null;
  deliveryTime: string;
  ingredients?: string;
  deliveryInfo?: string;
  category: "Bakso" | "Dimsum" | "Puding" | "Roti" | "Nugget" | "Ikan";
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: "Diproses" | "Dikirim" | "Selesai" | "Dibatalkan";
}

