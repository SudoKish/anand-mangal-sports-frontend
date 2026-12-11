import React, { useState } from 'react';
import {
  X,
  CheckCircle,
  ShieldCheck,
  QrCode,
  CreditCard,
  Banknote,
  Building,
  ArrowRight,
  Truck,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../services/api';
import { STORE_INFO } from '../data/sportsData';

const CheckoutModal = ({ isOpen, onClose, onOrderCompleted }) => {
  if (!isOpen) return null;

  const { cart, subtotal, discount, shippingFee, total, clearCart } = useCart();

  const [formData, setFormData] = useState({
    customer_name: 'Rahul Sharma',
    email: 'rahul.sports@gmail.com',
    phone: '+91 98765 43210',
    delivery_type: 'doorstep', // 'doorstep' or 'pickup'
    address: 'Flat 302, Shivaji Nagar',
    city: 'Arvi',
    state: 'Maharashtra',
    pincode: '442301',
    payment_method: 'UPI', // UPI, CARD, NETBANKING, COD
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Test card auto-filler
  const [cardData, setCardData] = useState({
    number: '4111 •••• •••• 1111',
    name: 'Rahul Sharma',
    expiry: '08/29',
    cvv: '982',
  });

  const effectiveShipping =
    formData.delivery_type === 'pickup' ? 0 : shippingFee;
  const finalOrderTotal = Math.max(0, subtotal - discount + effectiveShipping);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFillTestCard = () => {
    setCardData({
      number: '4532 8921 7310 4219',
      name: formData.customer_name || 'Rahul Sharma',
      expiry: '12/28',
      cvv: '743',
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const payload = {
        customer_name: formData.customer_name,
        email: formData.email,
        phone: formData.phone,
        delivery_type: formData.delivery_type,
        address:
          formData.delivery_type === 'pickup'
            ? 'Local Store Pickup (Arvi, Wardha)'
            : formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        payment_method: formData.payment_method,
        subtotal: subtotal,
        discount: discount,
        shipping_fee: effectiveShipping,
        total: finalOrderTotal,
        items: cart.map((i) => ({
          product_id: i.id,
          name: i.name,
          size: i.size,
          quantity: i.quantity,
          price: i.price,
        })),
      };

      const response = await placeOrder(payload);
      setCompletedOrder(response.order);
      clearCart();
      if (onOrderCompleted) onOrderCompleted(response.order);
    } catch (err) {
      setErrorMsg(err.message || 'Error processing order. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative bg-zinc-950 border border-zinc-800 w-full max-w-4xl max-h-[92vh] overflow-y-auto z-10 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-zinc-850 bg-zinc-950 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-red flex items-center justify-center text-white font-athletic font-bold text-lg rounded -skew-x-6">
              <span className="skew-x-6">AMS</span>
            </div>
            <div>
              <h2 className="font-athletic text-2xl font-bold uppercase text-white tracking-wide">
                {completedOrder ? 'Order Confirmed!' : 'Secure Express Checkout'}
              </h2>
              <p className="text-[11px] font-mono text-zinc-400">
                Anand Mangal Sports • Arvi, Wardha (Maharashtra)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Completed Order Confirmation View */}
        {completedOrder ? (
          <div className="p-8 text-center space-y-6 max-w-lg mx-auto py-12">
            <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-athletic text-4xl font-extrabold uppercase text-white">
                Payment Successful!
              </h3>
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                Thank you, <strong className="text-white">{completedOrder.customer_name}</strong>. Your equipment is confirmed and reserved at our Arvi main hub.
              </p>
            </div>

            <div className="p-5 bg-zinc-900/80 border border-zinc-800 rounded-xl text-left font-mono text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-zinc-500">Order Reference:</span>
                <span className="text-white font-bold">{completedOrder.order_number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Total Amount:</span>
                <span className="text-brand-red font-bold">
                  ₹{parseFloat(completedOrder.total).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Payment Mode:</span>
                <span className="text-white">{completedOrder.payment_method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Fulfillment Mode:</span>
                <span className="text-white">
                  {formData.delivery_type === 'pickup'
                    ? 'Store Pickup (Arvi, Wardha)'
                    : 'Courier Delivery (Pan-India)'}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3 rounded-lg font-athletic text-base font-bold uppercase tracking-wider transition-colors"
              >
                Back to Sports Store
              </button>
            </div>
          </div>
        ) : (
          /* Main Checkout Form */
          <form onSubmit={handlePlaceOrder} className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Form: Customer, Delivery & Payment */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Customer Details */}
                <div>
                  <h3 className="font-athletic text-base font-bold uppercase text-white tracking-wider flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-brand-red text-white text-xs flex items-center justify-center font-mono">1</span>
                    <span>Athlete Information</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="sm:col-span-2">
                      <label className="block text-zinc-400 font-mono mb-1">Full Name</label>
                      <input
                        type="text"
                        name="customer_name"
                        value={formData.customer_name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-brand-red"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 font-mono mb-1">Mobile (+91)</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-brand-red"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 font-mono mb-1">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-brand-red"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Delivery Method (Doorstep vs Arvi Store Pickup) */}
                <div>
                  <h3 className="font-athletic text-base font-bold uppercase text-white tracking-wider flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-brand-red text-white text-xs flex items-center justify-center font-mono">2</span>
                    <span>Delivery or Store Pickup</span>
                  </h3>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <label
                      onClick={() => setFormData({ ...formData, delivery_type: 'doorstep' })}
                      className={`p-3 rounded-lg border cursor-pointer flex flex-col justify-between ${
                        formData.delivery_type === 'doorstep'
                          ? 'border-brand-red bg-brand-red/10'
                          : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                      }`}
                    >
                      <div className="font-athletic font-bold uppercase text-white text-sm flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-brand-red" />
                        <span>Doorstep Courier</span>
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-1">2-4 Days Pan-India</div>
                      <div className="font-mono text-xs text-white font-semibold mt-2">
                        {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                      </div>
                    </label>

                    <label
                      onClick={() => setFormData({ ...formData, delivery_type: 'pickup' })}
                      className={`p-3 rounded-lg border cursor-pointer flex flex-col justify-between ${
                        formData.delivery_type === 'pickup'
                          ? 'border-brand-red bg-brand-red/10'
                          : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                      }`}
                    >
                      <div className="font-athletic font-bold uppercase text-white text-sm flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-brand-red" />
                        <span>Store Pickup (Arvi)</span>
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-1">Ready in 2 Hours</div>
                      <div className="font-mono text-xs text-emerald-400 font-semibold mt-2">
                        FREE (₹0)
                      </div>
                    </label>
                  </div>

                  {formData.delivery_type === 'doorstep' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="sm:col-span-2">
                        <label className="block text-zinc-400 font-mono mb-1">Street Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                      <div>
                        <label className="block text-zinc-400 font-mono mb-1">City</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                      <div>
                        <label className="block text-zinc-400 font-mono mb-1">PIN Code (6 digits)</label>
                        <input
                          type="text"
                          name="pincode"
                          maxLength={6}
                          value={formData.pincode}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-brand-red"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-zinc-900/70 border border-zinc-800 rounded-lg text-xs font-mono space-y-1">
                      <div className="text-white font-semibold flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-red" />
                        <span>Pickup Address:</span>
                      </div>
                      <p className="text-zinc-400 text-[11px]">{STORE_INFO.address}</p>
                      <p className="text-brand-red text-[11px]">{STORE_INFO.openingHours}</p>
                    </div>
                  )}
                </div>

                {/* 3. Payment Methods */}
                <div>
                  <h3 className="font-athletic text-base font-bold uppercase text-white tracking-wider flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-brand-red text-white text-xs flex items-center justify-center font-mono">3</span>
                    <span>Payment Method</span>
                  </h3>

                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {[
                      { id: 'UPI', label: 'UPI / QR', icon: QrCode },
                      { id: 'CARD', label: 'Card', icon: CreditCard },
                      { id: 'NETBANKING', label: 'NetBank', icon: Building },
                      { id: 'COD', label: 'COD', icon: Banknote },
                    ].map((mode) => {
                      const Icon = mode.icon;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, payment_method: mode.id })}
                          className={`p-2.5 rounded-lg border text-center flex flex-col items-center gap-1 transition-all ${
                            formData.payment_method === mode.id
                              ? 'border-brand-red bg-brand-red/10 text-white font-bold'
                              : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-[10px] font-athletic uppercase">{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* UPI QR Simulation */}
                  {formData.payment_method === 'UPI' && (
                    <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-300">Scan via GPay / PhonePe / Paytm:</span>
                        <span className="text-emerald-400">Zero Surcharge</span>
                      </div>
                      <div className="flex items-center gap-4 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                        <div className="w-20 h-20 bg-white p-1 rounded shrink-0 flex items-center justify-center">
                          <img
                            src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=upi://pay?pa=ams@upi&pn=AnandMangalSports&am=1000"
                            alt="UPI QR Code"
                            className="w-full h-full"
                          />
                        </div>
                        <div className="text-xs font-mono space-y-1">
                          <div className="text-white font-bold">VPA: anandmangal@icici</div>
                          <div className="text-zinc-400 text-[11px]">Instant SMS order confirmation.</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Simulation */}
                  {formData.payment_method === 'CARD' && (
                    <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl space-y-3">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-zinc-300">Debit / Credit Card:</span>
                        <button
                          type="button"
                          onClick={handleFillTestCard}
                          className="text-brand-red underline hover:text-white"
                        >
                          Auto-fill Test Card
                        </button>
                      </div>
                      <div className="space-y-2 text-xs font-mono">
                        <input
                          type="text"
                          placeholder="Card Number"
                          value={cardData.number}
                          onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={cardData.expiry}
                            onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                            className="bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-white"
                          />
                          <input
                            type="password"
                            placeholder="CVV"
                            value={cardData.cvv}
                            maxLength={4}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                            className="bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Net Banking */}
                  {formData.payment_method === 'NETBANKING' && (
                    <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300">
                      Supports HDFC, State Bank of India (SBI), ICICI Bank, Axis Bank and Bank of Maharashtra.
                    </div>
                  )}

                  {/* COD */}
                  {formData.payment_method === 'COD' && (
                    <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300 space-y-1">
                      <div>Pay with Cash or UPI upon package arrival at your doorstep.</div>
                      <div className="text-zinc-500 text-[11px]">Available across all serviceable PIN codes in Maharashtra and India.</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Summary Column */}
              <div className="lg:col-span-5 bg-zinc-900/70 border border-zinc-850 p-6 rounded-xl flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-athletic text-base font-bold uppercase text-white tracking-wider mb-4 pb-2 border-b border-zinc-800">
                    Order Summary ({cart.length} items)
                  </h3>

                  {/* Cart preview list */}
                  <div className="max-h-48 overflow-y-auto space-y-2 pr-1 divide-y divide-zinc-800/60">
                    {cart.map((item) => (
                      <div key={`${item.id}-${item.size}`} className="pt-2 flex justify-between items-center text-xs font-mono">
                        <div>
                          <div className="text-white font-medium line-clamp-1">{item.name}</div>
                          <div className="text-zinc-500 text-[11px]">Size: {item.size} × {item.quantity}</div>
                        </div>
                        <div className="text-white font-bold">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary Math */}
                  <div className="mt-4 pt-4 border-t border-zinc-800 space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal</span>
                      <span className="text-white">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>

                    {discount > 0 && (
                      <div className="flex justify-between text-brand-red">
                        <span>Coupon Savings</span>
                        <span>-₹{discount.toLocaleString('en-IN')}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-zinc-400">
                      <span>Shipping Fee</span>
                      <span>{effectiveShipping === 0 ? <strong className="text-emerald-400">FREE</strong> : `₹${effectiveShipping}`}</span>
                    </div>

                    <div className="flex justify-between text-lg font-bold text-white pt-3 border-t border-zinc-700">
                      <span className="font-athletic uppercase tracking-wider">Final Total</span>
                      <span className="font-mono text-white">₹{finalOrderTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs font-mono rounded">
                    {errorMsg}
                  </div>
                )}

                {/* Submit Order Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-lg font-athletic text-base font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-brand-red/25 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Processing Order...</span>
                  ) : (
                    <>
                      <span>Pay ₹{finalOrderTotal.toLocaleString('en-IN')} & Place Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
