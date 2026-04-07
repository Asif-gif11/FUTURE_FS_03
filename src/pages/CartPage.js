import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useCart } from '../cart/CartContext';

const formatPrice = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(value);

function CartPage() {
  const { items, updateQty, subtotal } = useCart();
  const isEmpty = items.length === 0;
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPincode, setCustomerPincode] = useState('');
  const [errors, setErrors] = useState({ name: '', address: '', pincode: '' });
  const whatsappNumber = '917867907161';
  const orderMessage = useMemo(() => {
    const lines = [
      'Hello, I want to place an order:',
      ...items.map(
        (item) => `${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`
      ),
      '',
      `Subtotal: ${formatPrice(subtotal)}`,
      `Name: ${customerName || '__________'}`,
      `Address: ${customerAddress || '__________'}`,
      `Pincode: ${customerPincode || '__________'}`,
      'Delivery:'
    ];
    return encodeURIComponent(lines.join('\n'));
  }, [items, subtotal, customerName, customerAddress, customerPincode]);
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${orderMessage}`;
  const nameRegex = /^[A-Za-z .'-]{2,}$/;
  const addressRegex = /[A-Za-z0-9]/;
  const pincodeRegex = /^\d{6}$/;
  const handleWhatsAppOrder = () => {
    const nextErrors = { name: '', address: '', pincode: '' };
    if (!customerName.trim() || !nameRegex.test(customerName.trim())) {
      nextErrors.name = 'Please enter a valid name.';
    }
    if (!customerAddress.trim() || !addressRegex.test(customerAddress.trim())) {
      nextErrors.address = 'Please enter a complete address.';
    }
    if (!customerPincode.trim() || !pincodeRegex.test(customerPincode.trim())) {
      nextErrors.pincode = 'Please enter a valid 6-digit pincode.';
    }
    setErrors(nextErrors);
    const isValid = !nextErrors.name && !nextErrors.address && !nextErrors.pincode;
    if (isValid) {
      window.open(whatsappLink, '_blank', 'noreferrer');
    }
  };


  return (
    <div className="font-body selection:bg-black selection:text-white bg-surface text-on-background min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-black/80 backdrop-blur-xl">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-full mx-auto">
          <Link
            className="font-headline text-2xl font-black tracking-tighter text-black dark:text-white"
            to="/"
          >
            AK SMART TV
          </Link>
          <div className="hidden md:flex items-center space-x-12">
            <Link
              className="font-headline uppercase tracking-[0.05rem] text-sm text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              to="/product/32"
            >
              32"
            </Link>
            <Link
              className="font-headline uppercase tracking-[0.05rem] text-sm text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              to="/product/43"
            >
              43"
            </Link>
            <Link
              className="font-headline uppercase tracking-[0.05rem] text-sm text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              to="/product/55"
            >
              55"
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link className="hover:opacity-70 transition-opacity duration-300 active:scale-95" to="/cart">
              <span className="material-symbols-outlined text-black dark:text-white" data-icon="shopping_cart">
                shopping_cart
              </span>
            </Link>
          </div>
        </div>
        <div className="flex md:hidden items-center gap-3 px-6 pb-4 overflow-x-auto">
          <Link
            className="font-headline text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-black/20 text-black hover:text-black transition-colors whitespace-nowrap"
            to="/product/32"
          >
            32"
          </Link>
          <Link
            className="font-headline text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-black/20 text-black hover:text-black transition-colors whitespace-nowrap"
            to="/product/43"
          >
            43"
          </Link>
          <Link
            className="font-headline text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-black/20 text-black hover:text-black transition-colors whitespace-nowrap"
            to="/product/55"
          >
            55"
          </Link>
        </div>
        <div className="bg-neutral-100 dark:bg-neutral-900 h-[1px] w-full"></div>
      </nav>

      <main className="pt-32 pb-24">
        <section className="max-w-[1200px] mx-auto px-8 lg:px-16">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex-1">
              <div className="mb-10">
                <p className="font-label text-[10px] uppercase tracking-widest text-secondary mb-4">
                  Cart Overview
                </p>
                <h1 className="font-headline text-4xl md:text-6xl font-black tracking-tighter">
                  Your Cart
                </h1>
              </div>

              {isEmpty ? (
                <div className="border border-black/10 bg-surface-container-lowest p-10">
                  <p className="font-headline text-2xl mb-4">Your cart is empty.</p>
                  <p className="text-secondary mb-8">
                    Explore the collection and add a piece that belongs in your space.
                  </p>
                  <Link
                    className="inline-block bg-primary text-on-primary px-8 py-4 font-label uppercase tracking-widest text-xs hover:bg-primary-fixed transition-colors"
                    to="/"
                  >
                    Back to Home
                  </Link>
                </div>
              ) : (
                <div className="border border-black/10 bg-surface-container-lowest">
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-black/10 text-[10px] uppercase tracking-widest text-neutral-500">
                    <div className="col-span-6">Product</div>
                    <div className="col-span-2 text-center">Qty</div>
                    <div className="col-span-2 text-right">Price</div>
                    <div className="col-span-2 text-right">Total</div>
                  </div>

                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 gap-4 px-6 py-6 items-center border-b border-black/10 last:border-b-0"
                    >
                      <div className="col-span-6 flex items-center gap-4">
                        <div className="w-20 h-16 bg-surface-container">
                          <img
                            alt={item.name}
                            className="w-full h-full object-cover grayscale"
                            src={item.image}
                          />
                        </div>
                        <div>
                          <p className="font-headline text-lg">{item.name}</p>
                          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                            {item.series}
                          </p>
                        </div>
                      </div>
                      <div className="col-span-2 text-center">
                        <div className="inline-flex items-center border border-black/10">
                          <button
                            className="px-3 py-2 text-xs"
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            -
                          </button>
                          <span className="px-4 text-xs">{item.quantity}</span>
                          <button
                            className="px-3 py-2 text-xs"
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="col-span-2 text-right text-sm">
                        {formatPrice(item.price)}
                      </div>
                      <div className="col-span-2 text-right text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {!isEmpty && (
              <aside className="w-full lg:w-[360px]">
                <div className="border border-black/10 bg-surface-container-lowest p-8 sticky top-32">
                  <h2 className="font-headline text-2xl mb-6">Summary</h2>
                  <div className="flex justify-between text-sm mb-3">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t border-black/10 pt-4 mb-8">
                    <span>Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <div className="mb-6">
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2">
                      Your Name
                    </label>
                    <input
                      className="w-full border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none focus:border-black/30"
                      placeholder="Enter your name"
                      value={customerName}
                      onChange={(event) => setCustomerName(event.target.value)}
                    />
                    {errors.name && (
                      <p className="mt-2 text-xs text-rose-600">{errors.name}</p>
                    )}
                  </div>
                  <div className="mb-6">
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2">
                      Full Address
                    </label>
                    <textarea
                      className="w-full border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none focus:border-black/30 min-h-[110px] resize-none"
                      placeholder="House no., street, area, landmark, city"
                      value={customerAddress}
                      onChange={(event) => setCustomerAddress(event.target.value)}
                    />
                    {errors.address && (
                      <p className="mt-2 text-xs text-rose-600">{errors.address}</p>
                    )}
                  </div>
                  <div className="mb-6">
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2">
                      Pincode
                    </label>
                    <input
                      className="w-full border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none focus:border-black/30"
                      placeholder="6-digit pincode"
                      value={customerPincode}
                      onChange={(event) => setCustomerPincode(event.target.value)}
                    />
                    {errors.pincode && (
                      <p className="mt-2 text-xs text-rose-600">{errors.pincode}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleWhatsAppOrder}
                    className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-[linear-gradient(110deg,#22c55e,#16a34a,#0ea5e9)] text-white py-4 font-label uppercase tracking-[0.25em] text-xs shadow-[0_18px_40px_rgba(16,185,129,0.45)] hover:brightness-110 transition-all duration-200 active:scale-95"
                  >
                    <span className="material-symbols-outlined text-base" data-icon="chat">
                      chat
                    </span>
                    Order via WhatsApp
                  </button>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-4">
                    Order confirmation happens on WhatsApp.
                  </p>
                </div>
              </aside>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-50 dark:bg-neutral-950 w-full py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-[1600px] mx-auto">
          <div className="font-headline text-lg font-bold text-black dark:text-white">AK SMART TV</div>
          <div className="font-body text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
            © 2024 AK SMART TV. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CartPage;



