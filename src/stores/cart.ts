import { defineStore } from "pinia"
import type { Product } from "../api/axios/product"

export interface CartItem extends Product {
  quantity: number
}

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [] as CartItem[],
  }),

  getters: {
    total: (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  },

  actions: {
    loadFromStorage() {
      const stored = localStorage.getItem("cart")
      if (stored) {
        this.items = JSON.parse(stored)
      }
    },

    saveToStorage() {
      localStorage.setItem("cart", JSON.stringify(this.items))
    },

    add(product: Product) {
      const item = this.items.find((i) => i.id === product.id)
      if (item) {
        item.quantity += 1
      } else {
        this.items.push({ ...product, quantity: 1 })
      }
      this.saveToStorage()
    },

    remove(id: number) {
      this.items = this.items.filter((i) => i.id !== id)
      this.saveToStorage()
    },

    clear() {
      this.items = []
      this.saveToStorage()
    },
  },
})
