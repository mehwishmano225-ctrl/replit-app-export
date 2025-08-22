import { type MenuItem, type InsertMenuItem, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Menu items
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private menuItems: Map<string, MenuItem>;
  private orders: Map<string, Order>;

  constructor() {
    this.menuItems = new Map();
    this.orders = new Map();
    this.seedMenuItems();
  }

  private seedMenuItems() {
    const items: MenuItem[] = [
      // Appetizers
      {
        id: "1",
        name: "Crispy Spring Rolls",
        description: "Fresh vegetables wrapped in crispy pastry with sweet chili sauce",
        price: "8.99",
        image: "https://images.unsplash.com/photo-1518047601542-79f18c655718?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "appetizers"
      },
      {
        id: "2",
        name: "Creamy Tomato Soup",
        description: "Rich and creamy tomato soup with fresh basil and crusty bread",
        price: "6.99",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "appetizers"
      },
      // Main Courses
      {
        id: "3",
        name: "Margherita Supreme",
        description: "Fresh mozzarella, basil, and tomato sauce on crispy crust",
        price: "18.99",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "mains"
      },
      {
        id: "4",
        name: "Prime Ribeye Steak",
        description: "Perfectly grilled ribeye with roasted vegetables and garlic butter",
        price: "32.99",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "mains"
      },
      {
        id: "5",
        name: "Fettuccine Alfredo",
        description: "Creamy fettuccine pasta with parmesan cheese and fresh herbs",
        price: "16.99",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "mains"
      },
      {
        id: "6",
        name: "Power Buddha Bowl",
        description: "Quinoa, roasted vegetables, avocado, and tahini dressing",
        price: "14.99",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "mains"
      },
      {
        id: "7",
        name: "Grilled Salmon",
        description: "Fresh Atlantic salmon with seasonal vegetables",
        price: "24.99",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "mains"
      },
      {
        id: "8",
        name: "Chicken Caesar Salad",
        description: "Grilled chicken breast with romaine, parmesan, and croutons",
        price: "13.99",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "mains"
      },
      // Desserts
      {
        id: "9",
        name: "Chocolate Fudge Cake",
        description: "Rich chocolate cake with fudge frosting and fresh berries",
        price: "7.99",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "desserts"
      },
      {
        id: "10",
        name: "Classic Tiramisu",
        description: "Traditional Italian dessert with coffee, mascarpone, and cocoa",
        price: "8.99",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "desserts"
      },
      // Beverages
      {
        id: "11",
        name: "Iced Coffee",
        description: "Freshly brewed coffee served over ice with cream",
        price: "4.99",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "beverages"
      },
      {
        id: "12",
        name: "Mixed Berry Smoothie",
        description: "Fresh berries blended with yogurt and honey",
        price: "6.99",
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "beverages"
      }
    ];

    items.forEach(item => {
      this.menuItems.set(item.id, item);
    });
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(item => item.category === category);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      status: "pending",
      specialInstructions: insertOrder.specialInstructions || null,
      total: insertOrder.total.toString()
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }
}

export const storage = new MemStorage();
