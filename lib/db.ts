import { randomUUID } from "crypto"
import type { FoodItem, User } from "./types"

const users = new Map<string, User>()
const foods = new Map<string, FoodItem>()

export const db = {
  // Users
  async createUser(email: string, password: string, role: User["role"]): Promise<User> {
    const existing = Array.from(users.values()).find((u) => u.email === email)
    if (existing) throw new Error("User already exists")
    const user: User = { id: randomUUID(), email, password, role }
    users.set(user.id, user)
    return user
  },
  async findUserByEmail(email: string) {
    return Array.from(users.values()).find((u) => u.email === email) || null
  },
  async findUserById(id: string) {
    return users.get(id) || null
  },

  // Foods
  async addFood(data: Omit<FoodItem, "id" | "createdAt">) {
    const item: FoodItem = { id: randomUUID(), createdAt: new Date().toISOString(), ...data }
    foods.set(item.id, item)
    return item
  },
  async deleteFood(id: string, byUserId: string) {
    const item = foods.get(id)
    if (!item || item.cookId !== byUserId) return false
    foods.delete(id)
    return true
  },
  async allFoods(query?: string) {
    let items = Array.from(foods.values())
    if (query) {
      const q = query.toLowerCase()
      items = items.filter((i) => i.name.toLowerCase().includes(q) || (i.category || "").toLowerCase().includes(q))
    }
    return items
  },
  async foodsByCook(cookId: string) {
    return Array.from(foods.values()).filter((f) => f.cookId === cookId)
  },
}
;(async () => {
  if ((await db.allFoods()).length === 0) {
    const demoCook: User = { id: "demo-cook", email: "cook@demo.dev", password: "demo", role: "cook" }
    const demoCustomer: User = { id: "demo-customer", email: "customer@demo.dev", password: "demo", role: "customer" }
    const demoAdmin: User = { id: "demo-admin", email: "admin@demo.dev", password: "demo", role: "admin" }
    users.set(demoCook.id, demoCook)
    users.set(demoCustomer.id, demoCustomer)
    users.set(demoAdmin.id, demoAdmin)
    await db.addFood({
      name: "Chocolate Truffle Cake",
      price: 799,
      category: "Cakes",
      imageUrl: "",
      description: "Rich, moist, 1kg",
      cookId: demoCook.id,
    })
    await db.addFood({
      name: "Masala Paneer Curry",
      price: 249,
      category: "Indian Curries",
      imageUrl: "",
      description: "Serves 2 with gravy",
      cookId: demoCook.id,
    })
    await db.addFood({
      name: "Blueberry Muffins (6)",
      price: 299,
      category: "Muffins",
      imageUrl: "",
      description: "Buttery & fluffy",
      cookId: demoCook.id,
    })
  }
})()
