'use client';

import { useState, useEffect } from 'react';

type CartItem = {
  id: number;
  name: string;
  price: number;
  type?: string;
  color?: string;
  size?: string;
  customName?: string;
  customNumber?: string;
};

export default function JerseyFestival() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [paystackReady, setPaystackReady] = useState(false);

  // Wait for Paystack script to load
  useEffect(() => {
    const check = setInterval(() => {
      if ((window as any).PaystackPop) {
        setPaystackReady(true);
        clearInterval(check);
      }
    }, 300);
    return () => clearInterval(check);
  }, []);

  const tickets = [
    { id: 1, name: "General Admission", price: 2500, type: "3-Day Access" },
    { id: 2, name: "VIP Experience", price: 5500, type: "VIP Area + Meet & Greet" },
    { id: 3, name: "Early Bird Ticket", price: 1800, type: "Limited Offer" },
  ];

  const jerseyColors = [
    { name: "Black", value: "#111111" },
    { name: "White", value: "#ffffff" },
    { name: "Red", value: "#ef4444" },
    { name: "Blue", value: "#3b82f6" },
    { name: "Green", value: "#22c55e" },
  ];

  const sizes = ["S", "M", "L", "XL"];

  const [selectedColor, setSelectedColor] = useState(jerseyColors[0]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [customName, setCustomName] = useState("");
  const [customNumber, setCustomNumber] = useState("");

  const addToCart = (item: any) => {
    setCart([...cart, { ...item, id: Date.now() }]);
    alert(`${item.name} added to cart!`);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePayment = () => {
    if (cart.length === 0) return alert("Cart is empty!");

    if (!paystackReady) {
      return alert("Paystack is still loading. Please wait 2–3 seconds and try again.");
    }

    const handler = (window as any).PaystackPop.setup({
      key: "pk_test_26d31d7a3310335ab7bae8c128447c1fcd5c590a",
      email: "tevin@jerseyfestival.com",
      amount: total * 100,
      currency: "KES",
      ref: `JF_${Date.now()}`,
      callback: function (response: any) {
        alert(`🎉 Payment Successful!\nReference: ${response.reference}\nThank you for supporting Jersey Festival!`);
        setCart([]);
        setShowCart(false);
      },
      onClose: function () {
        alert("Payment was cancelled.");
      }
    });

    handler.openIframe();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819')] bg-cover bg-center opacity-70"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-7xl md:text-8xl font-bold tracking-tighter mb-4">
            JERSEY<br />FESTIVAL
          </h1>
          <p className="text-2xl md:text-3xl mb-8 text-yellow-400">
            15 - 17 August 2026 • Nairobi, Kenya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#tickets" className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-xl px-10 py-4 rounded-full transition">GET TICKETS NOW</a>
            <a href="#jerseys" className="border-2 border-white hover:bg-white hover:text-black font-bold text-xl px-10 py-4 rounded-full transition">SHOP JERSEYS</a>
          </div>
        </div>
      </section>

      {/* Tickets Section */}
      <section id="tickets" className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Festival Tickets</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {tickets.map(t => (
              <div key={t.id} className="bg-zinc-900 p-8 rounded-3xl border border-yellow-400/30 hover:border-yellow-400 transition-all">
                <h3 className="text-3xl font-bold">{t.name}</h3>
                <p className="text-zinc-400 my-4">{t.type}</p>
                <p className="text-6xl font-bold">KSh {t.price}</p>
                <button onClick={() => addToCart(t)} className="mt-8 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 rounded-full">
                  ADD TO CART
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Jerseys Section */}
      <section id="jerseys" className="py-20 bg-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Custom Festival Jerseys</h2>
          <p className="text-center text-xl text-zinc-400 mb-12">KSh 3,200 each</p>

          <div className="max-w-2xl mx-auto bg-zinc-800 rounded-3xl p-10">
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Jersey Color</h3>
              <div className="flex gap-4 justify-center flex-wrap">
                {jerseyColors.map(c => (
                  <button key={c.name} onClick={() => setSelectedColor(c)}
                    className={`w-14 h-14 rounded-full border-4 ${selectedColor.name === c.name ? 'border-yellow-400 scale-110' : 'border-transparent'}`}
                    style={{ backgroundColor: c.value }} />
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Size</h3>
              <div className="flex gap-3 justify-center">
                {sizes.map(s => (
                  <button key={s} onClick={() => setSelectedSize(s)}
                    className={`px-8 py-3 rounded-xl font-bold ${selectedSize === s ? 'bg-yellow-400 text-black' : 'bg-zinc-700 hover:bg-zinc-600'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div>
                <label className="block text-sm mb-2">Name on Back</label>
                <input type="text" value={customName} onChange={e => setCustomName(e.target.value)} placeholder="e.g. Tevin" className="w-full bg-zinc-900 border border-zinc-600 rounded-xl px-5 py-3" />
              </div>
              <div>
                <label className="block text-sm mb-2">Number on Back</label>
                <input type="text" value={customNumber} onChange={e => setCustomNumber(e.target.value)} placeholder="e.g. 07" className="w-full bg-zinc-900 border border-zinc-600 rounded-xl px-5 py-3" />
              </div>
            </div>

            <button 
              onClick={() => addToCart({
                name: "Custom Festival Jersey",
                price: 3200,
                color: selectedColor.name,
                size: selectedSize,
                customName: customName || "FAN",
                customNumber: customNumber || "07"
              })}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-5 rounded-2xl text-xl"
            >
              ADD CUSTOM JERSEY - KSh 3,200
            </button>
          </div>
        </div>
      </section>

      {/* Floating Cart Button */}
      <button onClick={() => setShowCart(true)}
        className="fixed bottom-8 right-8 bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 shadow-2xl z-50">
        🛒 Cart ({cart.length})
      </button>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 rounded-3xl p-8 max-w-lg w-full">
            <h3 className="text-3xl font-bold mb-6">Your Cart</h3>

            {cart.length === 0 ? (
              <p className="text-center py-12 text-zinc-400">Your cart is empty</p>
            ) : (
              <div className="space-y-6">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center border-b border-zinc-700 pb-4">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      {item.color && <p className="text-sm text-zinc-400">{item.color} • {item.size}</p>}
                    </div>
                    <p className="font-bold">KSh {item.price}</p>
                  </div>
                ))}
                <div className="pt-6 text-2xl font-bold flex justify-between border-t border-zinc-700">
                  <span>Total</span>
                  <span>KSh {total}</span>
                </div>
              </div>
            )}

            <div className="mt-8 flex gap-4">
              <button onClick={() => setShowCart(false)} className="flex-1 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-2xl font-medium">Close</button>
              {cart.length > 0 && (
                <button 
                  onClick={handlePayment}
                  className="flex-1 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl"
                >
                  PAY WITH PAYSTACK
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}