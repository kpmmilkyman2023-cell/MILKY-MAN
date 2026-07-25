import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { ShoppingCart, Trash2, ArrowLeft, CheckCircle2, ShoppingBag } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { orders as initialOrders } from "@/lib/mock-data";
import { api } from "@/lib/api-client";

export const Route = createFileRoute("/company/cart")({
  head: () => ({ meta: [{ title: "Shopping Cart — D+ Milky Man" }] }),
  component: CompanyCartPage,
});

interface CartItem {
  cartId: string;
  id: string;
  name: string;
  category: string;
  price: number;
  qty: number;
  variant: string;
  image: string;
}

function CompanyCartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [newOrderNum, setNewOrderNum] = useState("");

  const [gstRate, setGstRate] = useState(5);
  const [deliveryChargeSetting, setDeliveryChargeSetting] = useState(150);
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState(2000);

  // Load cart items and settings on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("mm_cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }

    const savedSettings = localStorage.getItem("mm_settings");
    if (savedSettings) {
      const data = JSON.parse(savedSettings);
      if (data.gstRate) setGstRate(parseFloat(data.gstRate));
      if (data.deliveryCharge) setDeliveryChargeSetting(parseFloat(data.deliveryCharge));
      if (data.freeDeliveryThreshold) setFreeDeliveryThreshold(parseFloat(data.freeDeliveryThreshold));
    }
  }, []);

  const updateCart = (newItems: CartItem[]) => {
    setCartItems(newItems);
    localStorage.setItem("mm_cart", JSON.stringify(newItems));
  };

  const handleQtyChange = (cartId: string, change: number) => {
    const updated = cartItems.map((item) => {
      if (item.cartId === cartId) {
        const newQty = Math.max(1, item.qty + change);
        return { ...item, qty: newQty };
      }
      return item;
    });
    updateCart(updated);
  };

  const handleRemove = (cartId: string) => {
    const updated = cartItems.filter((item) => item.cartId !== cartId);
    updateCart(updated);
    toast.success("Item removed from cart");
  };

  const handleClear = () => {
    updateCart([]);
    toast.success("Cart cleared");
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const gst = Math.round(subtotal * (gstRate / 100));
  const deliveryCharges = subtotal > 0 ? (subtotal >= freeDeliveryThreshold ? 0 : deliveryChargeSetting) : 0;
  const grandTotal = subtotal + gst + deliveryCharges;

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) return;
    
    // Load existing orders
    const savedOrdersRaw = localStorage.getItem("mm_orders");
    const currentOrders = savedOrdersRaw ? JSON.parse(savedOrdersRaw) : initialOrders;

    const orderNumber = `MM-${1000 + currentOrders.length + 1}`;
    
    // Create new order
    const userRaw = localStorage.getItem("mm_user");
    const user = userRaw ? JSON.parse(userRaw) : { name: "FreshMart Retail", companyId: "c1" };

    const newOrder = {
      id: `o_${Date.now()}`,
      number: orderNumber,
      companyId: user.companyId || "c1",
      companyName: user.name || "FreshMart Retail",
      items: cartItems.map((item) => ({
        productId: item.id,
        productName: `${item.name} (${item.variant})`,
        qty: item.qty,
        price: item.price,
      })),
      amount: grandTotal,
      orderedAt: new Date().toISOString().split("T")[0],
      status: "pending",
      payment: "unpaid",
    };

    // Save orders
    await api.createOrder(newOrder);

    // Trigger Notification
    const savedNotifsRaw = localStorage.getItem("mm_notifications");
    const notifs = savedNotifsRaw ? JSON.parse(savedNotifsRaw) : [];
    const newNotif = {
      id: `n_${Date.now()}`,
      title: "Order Placed Successfully",
      message: `Your new order ${orderNumber} totaling ₹${grandTotal.toLocaleString()} has been placed and is pending review.`,
      type: "success",
      read: false,
      createdAt: new Date().toISOString().split("T")[0],
    };
    localStorage.setItem("mm_notifications", JSON.stringify([newNotif, ...notifs]));

    // Clear cart
    updateCart([]);
    
    setNewOrderNum(orderNumber);
    setShowConfirmModal(false);
    setOrderComplete(true);
    toast.success(`Order ${orderNumber} placed successfully!`);
  };

  if (orderComplete) {
    return (
      <AppShell
        role="company"
        navItems={companyNav}
        title="Order Placed"
        breadcrumbs={[
          { label: "Home", to: "/company/dashboard" },
          { label: "Cart", to: "/company/cart" },
          { label: "Success" },
        ]}
      >
        <div className="max-w-md mx-auto mt-12 text-center rounded-3xl border border-border bg-card p-8 shadow-soft">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground">Order Placed Successfully!</h2>
          <p className="text-muted-foreground text-sm mt-2">
            Your order number is <span className="font-bold text-primary">{newOrderNum}</span>. You can track this order's processing and delivery status in your orders panel.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <Button
              onClick={() => navigate({ to: "/company/orders" as any })}
              className="rounded-full bg-primary hover:bg-primary-glow text-white font-semibold w-full h-11"
            >
              Track Deliveries
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/company/products" as any })}
              className="rounded-full border-border text-foreground hover:bg-secondary w-full h-11"
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="Shopping Cart"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "Cart" },
      ]}
    >
      {cartItems.length === 0 ? (
        <div className="max-w-lg mx-auto text-center rounded-3xl border border-dashed border-border p-12 bg-card shadow-soft">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/60 text-muted-foreground mx-auto mb-4">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h3 className="font-semibold text-lg">Your cart is empty</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
            You haven't added any products to your order yet. Start browsing fresh dairy essentials.
          </p>
          <Button
            onClick={() => navigate({ to: "/company/products" as any })}
            className="mt-6 rounded-full bg-primary hover:bg-primary-glow text-white px-6 h-11"
          >
            Browse Products
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground font-semibold">
                {cartItems.reduce((acc, item) => acc + item.qty, 0)} items in your cart
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                className="text-destructive hover:bg-destructive/10 cursor-pointer"
              >
                <Trash2 className="h-4 w-4 mr-1.5" />
                Clear Cart
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-secondary/40 text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border">
                    <tr>
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4">Quantity Option</th>
                      <th className="px-6 py-4 text-center">Qty</th>
                      <th className="px-6 py-4 text-right">Price</th>
                      <th className="px-6 py-4 text-right">Total</th>
                      <th className="px-6 py-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {cartItems.map((item) => (
                      <tr key={item.cartId} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-xl bg-secondary/30 flex items-center justify-center p-2 shrink-0">
                              <img src={item.image} alt={item.name} className="max-h-full object-contain" />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground leading-tight">{item.name}</p>
                              <p className="text-[10px] text-muted-foreground uppercase font-semibold mt-0.5">{item.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-muted-foreground">{item.variant}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-full"
                              onClick={() => handleQtyChange(item.cartId, -1)}
                            >
                              -
                            </Button>
                            <span className="font-bold w-6 text-center">{item.qty}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-full"
                              onClick={() => handleQtyChange(item.cartId, 1)}
                            >
                              +
                            </Button>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right font-medium text-muted-foreground">₹{item.price}</td>
                        <td className="px-6 py-4 text-right font-bold text-primary">₹{(item.price * item.qty).toLocaleString()}</td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleRemove(item.cartId)}
                            className="text-destructive hover:text-red-600 p-1.5 rounded-full hover:bg-destructive/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <Link
              to="/company/products"
              className="inline-flex items-center text-xs font-semibold text-primary hover:underline gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary Card */}
          <div>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sticky top-24">
              <h3 className="font-display text-lg font-bold text-foreground mb-4">Order Summary</h3>
              
              <div className="space-y-3 text-sm pb-4 border-b border-border/60">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">GST ({gstRate}% tax)</span>
                  <span className="font-semibold">₹{gst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Charges</span>
                  <span className="font-semibold">
                    {deliveryCharges === 0 ? (
                      <span className="text-success">Free Delivery</span>
                    ) : (
                      `₹${deliveryCharges}`
                    )}
                  </span>
                </div>
                {deliveryCharges > 0 && (
                  <p className="text-[10px] text-warning bg-warning/10 p-2 rounded-lg mt-1">
                    Add products worth ₹{(freeDeliveryThreshold - subtotal).toLocaleString()} more for free shipping!
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center py-4">
                <span className="font-display text-base font-bold text-foreground">Grand Total</span>
                <span className="font-display text-xl font-extrabold text-primary">₹{grandTotal.toLocaleString()}</span>
              </div>

              <Button
                onClick={() => setShowConfirmModal(true)}
                className="w-full rounded-full bg-primary hover:bg-primary-glow text-white font-semibold h-11 mt-2 cursor-pointer"
              >
                Place Order
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmModal} onOpenChange={setShowConfirmModal}>
        <DialogContent className="rounded-3xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-primary">Confirm Placement of Order</DialogTitle>
            <DialogDescription className="text-sm">
              Please review your cart summary and click confirm to submit this order to the distributor.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 my-4 bg-secondary/30 p-4 rounded-2xl border border-border/40 text-sm">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border/60 pb-2">
              <span>Item</span>
              <span>Total Price</span>
            </div>
            <div className="space-y-2 max-h-36 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.cartId} className="flex justify-between">
                  <span className="text-muted-foreground">{item.name} ({item.variant}) x {item.qty}</span>
                  <span className="font-semibold">₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border/60 pt-2 flex justify-between font-bold text-primary">
              <span>Grand Total (incl. GST)</span>
              <span>₹{grandTotal.toLocaleString()}</span>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              className="rounded-full flex-1"
              onClick={() => setShowConfirmModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="rounded-full bg-primary hover:bg-primary-glow text-white flex-1"
              onClick={handlePlaceOrder}
            >
              Confirm & Place
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
