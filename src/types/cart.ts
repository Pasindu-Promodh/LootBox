export interface Cart {
  id: string;
  name: string;
  pre_discount_price: number; 
  price: number;
  quantity: number;
  image?: string;
  /** The product's delivery charge, charged once per order. */
  delivery_fee: number;
}

export interface CartStorageItem {
  id: string;
  quantity: number;
}