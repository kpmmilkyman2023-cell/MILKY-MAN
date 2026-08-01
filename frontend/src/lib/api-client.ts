import { initialNotifications, type Notification } from "./mock-data";

const BACKEND_BASE = 
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://127.0.0.1:8000/api"
    : "https://milky-man-aojm.onrender.com/api";

// Web Audio API Synthesizer Bell Notification Sound
export function playBellSound() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    // High note (A5)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(880, now);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    
    // Low harmonic note (A4)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(440, now);
    gain2.gain.setValueAtTime(0.05, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.8);
    osc2.stop(now + 0.6);
  } catch (e) {
    console.error("Audio playback error", e);
  }
}

// REST helper
async function request(path: string, options?: RequestInit) {
  try {
    const url = `${BACKEND_BASE}${path}`;
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `HTTP error ${res.status}`);
    }
    return await res.json();
  } catch (e) {
    console.warn(`Backend connection failed for ${path}:`, e);
    throw e;
  }
}

export const api = {
  // Categories
  async getCategories(): Promise<any[]> {
    try {
      const list = await request("/categories/");
      localStorage.setItem("mm_categories", JSON.stringify(list));
      return list;
    } catch {
      const saved = localStorage.getItem("mm_categories");
      return saved ? JSON.parse(saved) : [];
    }
  },

  async saveCategory(cat: any): Promise<any> {
    try {
      // Check if it exists to decide POST or PUT
      let exists = false;
      try {
        await request(`/categories/${cat.id}/`);
        exists = true;
      } catch {}
      
      const res = await request(exists ? `/categories/${cat.id}/` : "/categories/", {
        method: exists ? "PUT" : "POST",
        body: JSON.stringify(cat),
      });
      // Refresh local copy
      await this.getCategories();
      return res;
    } catch {
      // Local fallback
      const saved = localStorage.getItem("mm_categories");
      const list = saved ? JSON.parse(saved) : [];
      const updated = list.filter((c: any) => c.id !== cat.id);
      updated.push(cat);
      localStorage.setItem("mm_categories", JSON.stringify(updated));
      return cat;
    }
  },

  async deleteCategory(id: string): Promise<void> {
    try {
      await request(`/categories/${id}/`, { method: "DELETE" });
      await this.getCategories();
    } catch {
      const saved = localStorage.getItem("mm_categories");
      const list = saved ? JSON.parse(saved) : [];
      localStorage.setItem("mm_categories", JSON.stringify(list.filter((c: any) => c.id !== id)));
    }
  },

  // Products
  async getProducts(): Promise<any[]> {
    try {
      const list = await request("/products/");
      localStorage.setItem("mm_products", JSON.stringify(list));
      return list;
    } catch {
      const saved = localStorage.getItem("mm_products");
      return saved ? JSON.parse(saved) : [];
    }
  },

  async saveProduct(prod: any): Promise<any> {
    try {
      // Format payload for backend: serializer expects nested variants or matches
      const payload = {
        id: prod.id,
        name: prod.name,
        categoryId: prod.categoryId,
        description: prod.description || "",
        image: prod.image || "",
        stock: prod.stock,
        active: prod.active,
        variants: prod.variants,
      };

      let exists = false;
      try {
        await request(`/products/${prod.id}/`);
        exists = true;
      } catch {}

      const res = await request(exists ? `/products/${prod.id}/` : "/products/", {
        method: exists ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      await this.getProducts();
      return res;
    } catch (e) {
      console.error("Local save fallback due to error:", e);
      const saved = localStorage.getItem("mm_products");
      const list = saved ? JSON.parse(saved) : [];
      const updated = list.filter((p: any) => p.id !== prod.id);
      updated.push(prod);
      localStorage.setItem("mm_products", JSON.stringify(updated));
      return prod;
    }
  },

  async deleteProduct(id: string): Promise<void> {
    try {
      await request(`/products/${id}/`, { method: "DELETE" });
      await this.getProducts();
    } catch {
      const saved = localStorage.getItem("mm_products");
      const list = saved ? JSON.parse(saved) : [];
      localStorage.setItem("mm_products", JSON.stringify(list.filter((p: any) => p.id !== id)));
    }
  },

  // Orders
  async getOrders(): Promise<any[]> {
    try {
      const list = await request("/orders/");
      localStorage.setItem("mm_orders", JSON.stringify(list));
      return list;
    } catch {
      const saved = localStorage.getItem("mm_orders");
      return saved ? JSON.parse(saved) : [];
    }
  },

  async createOrder(order: any): Promise<any> {
    try {
      // Map properties to django serializer format
      const payload = {
        id: order.id,
        number: order.number,
        companyId: order.companyId,
        items: order.items.map((i: any) => ({
          productId: i.productId,
          productName: i.productName,
          qty: i.qty,
          price: i.price,
        })),
        amount: order.amount,
        status: order.status,
        payment: order.payment,
      };

      const res = await request("/orders/", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      playBellSound();
      await this.getOrders();
      return res;
    } catch {
      const saved = localStorage.getItem("mm_orders");
      const list = saved ? JSON.parse(saved) : [];
      localStorage.setItem("mm_orders", JSON.stringify([order, ...list]));
      playBellSound();
      return order;
    }
  },

  async updateOrderStatus(id: string, status: string, payment: string): Promise<any> {
    try {
      // Fetch existing order details first
      const existing = await request(`/orders/${id}/`);
      const payload = {
        ...existing,
        status,
        payment,
      };
      const res = await request(`/orders/${id}/`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      await this.getOrders();
      return res;
    } catch {
      const saved = localStorage.getItem("mm_orders");
      const list = saved ? JSON.parse(saved) : [];
      const updated = list.map((o: any) => o.id === id ? { ...o, status, payment } : o);
      localStorage.setItem("mm_orders", JSON.stringify(updated));
    }
  },

  // Seed Helper to initialize database if empty
  async seedInitialDataIfEmpty(initialCats: any[], initialProds: any[]) {
    try {
      const backendCats = await request("/categories/");
      if (backendCats.length === 0) {
        console.log("Seeding backend categories...");
        for (const cat of initialCats) {
          await request("/categories/", {
            method: "POST",
            body: JSON.stringify({
              id: cat.id,
              name: cat.name,
              description: cat.description || "",
              image: cat.image || "",
              active: cat.active,
            }),
          });
        }
      }

      const backendProds = await request("/products/");
      if (backendProds.length === 0) {
        console.log("Seeding backend products...");
        for (const prod of initialProds) {
          await request("/products/", {
            method: "POST",
            body: JSON.stringify({
              id: prod.id,
              name: prod.name,
              categoryId: prod.categoryId,
              description: prod.description || "",
              image: prod.image || "",
              stock: prod.stock,
              active: prod.active,
              variants: prod.variants,
            }),
          });
        }
      }
    } catch (e) {
      console.warn("Auto-seeding was skipped:", e);
    }
  }
};
