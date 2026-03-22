export type Role = "customer" | "cook" | "admin"

export type User = {
  id: string
  email: string
  password: string // NOTE: plain for local dev only
  role: Role
}

export type FoodItem = {
  id: string
  name: string
  price: number
  category: string
  imageUrl?: string
  description?: string
  cookId: string
  createdAt: string
}
