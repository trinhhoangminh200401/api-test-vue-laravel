// src/api/product.ts
import api from "../index"

export interface Product {
  id: number
  name: string
  price: number
  stock: number
  image?: string
  created_at: string
  updated_at: string
}


export async function fetchProducts(params?: {
  search?: string
  min?: number
  max?: number
  page?: number
  per_page?: number
}) {
  const response = await api.get("/products", { params })
  return response.data
}


export const createProduct = async (data: Omit<Product, "id" | "created_at" | "updated_at">) => {
  const res = await api.post("/products", data)
  return res.data
}

export const updateProduct = async (id: number, data: Partial<Product>) => {
  const res = await api.put(`/products/${id}`, data)
  return res.data
}

export const deleteProduct = async (id: number) => {
  await api.delete(`/products/${id}`)
}
