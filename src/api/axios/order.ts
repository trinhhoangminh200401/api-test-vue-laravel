// src/api/axios/order.ts
import api from "../index"; 

// 1️⃣ Order item khi tạo order
export interface OrderItem {
  product_id: number;
  quantity: number;
}

// 2️⃣ Payload gửi lên API để tạo order
export interface OrderPayload {
  items: OrderItem[];
}

export interface OrderResponse {
  id: number;
  user_id: number;
  product_id: number;
  quantity: number;
  total: number;
  status: string;
  created_at: string;
  updated_at: string;
  product?: {        
    id: number;
    name: string;
    price: number;
  }
}

export interface CreateOrderResponse {
  message: string;
  orders: OrderResponse[];
}

export interface OrderListResponse {
  data: OrderResponse[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const createOrder = (payload: OrderPayload) => {
  return api.post<CreateOrderResponse>("/order", payload);
};

export const getOrders = (params?: { page?: number; per_page?: number; from?: string; to?: string }) => {
  return api.get<OrderListResponse>("/orders", { params });
};
