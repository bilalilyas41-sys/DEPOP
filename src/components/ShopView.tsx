/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShopItem, CartItem } from '../types';
import { INITIAL_PRODUCTS } from '../data';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Filter, 
  Heart, 
  User, 
  Tag, 
  ArrowRight, 
  CheckCircle,
  X,
  Upload,
  Sparkles,
  Search,
  Check
} from 'lucide-react';

interface ShopViewProps {
  onSuccess: () => void;
}

export default function ShopView({ onSuccess }: ShopViewProps) {
  // Store States
  const [products, setProducts] = useState<ShopItem[]>(INITIAL_PRODUCTS);
  const [selectedAesthetic, setSelectedAesthetic] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Selected Item Modal State
  const [focusedProduct, setFocusedProduct] = useState<ShopItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [modalSuccessMsg, setModalSuccessMsg] = useState(false);

  // Cart States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0); // decimal e.g. 0.1 for 10%

  // Listing Form States
  const [showListingForm, setShowListingForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newAesthetic, setNewAesthetic] = useState<'Y2K Vintage' | 'Gorpcore' | 'Grunge' | 'Minimalist Block'>('Y2K Vintage');
  const [newCategory, setNewCategory] = useState('Jackets');
  const [newSize, setNewSize] = useState<'XS' | 'S' | 'M' | 'L' | 'XL' | 'One Size'>('M');
  const [newCondition, setNewCondition] = useState<'Brand New' | 'Like New' | 'Excellent' | 'Good' | 'Fair'>('Excellent');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1542060748-10c28b629f6f?w=600&fit=crop&q=80'); // default backup

  // Checkout states
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingPostcode, setShippingPostcode] = useState('');
  const [shippingEmail, setShippingEmail] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Sizing mock database
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'One Size'];

  // Categories helper
  const categories = ['All', 'Jackets', 'Pants', 'Sweaters', 'Shirts', 'Shoes', 'Accessories'];
  const aesthetics = ['All', 'Y2K Vintage', 'Gorpcore', 'Grunge', 'Minimalist Block'];

  // Dynamic filter lists
  const filteredProducts = products.filter(prod => {
    const matchesAesthetic = selectedAesthetic === 'All' ? true : prod.aesthetic === selectedAesthetic;
    const matchesCategory = selectedCategory === 'All' ? true : prod.category === selectedCategory;
    const matchesKeyword = searchQuery === '' ? true : 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAesthetic && matchesCategory && matchesKeyword;
  });

  // Like items locally
  const toggleLikeProduct = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        // Toggle simulated like count
        const hasLikedBefore = (p as any).hasLiked;
        return {
          ...p,
          likes: hasLikedBefore ? p.likes - 1 : p.likes + 1,
          hasLiked: !hasLikedBefore
        } as any;
      }
      return p;
    }));
  };

  // Cart operations
  const addToCart = (product: ShopItem, size: string) => {
    if (!size) return;
    setCart(prev => {
      const existing = prev.find(item => item.item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.item.id === product.id && item.selectedSize === size) 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { item: product, quantity: 1, selectedSize: size }];
    });

    setModalSuccessMsg(true);
    setTimeout(() => {
      setModalSuccessMsg(false);
      setFocusedProduct(null); // auto close modal for speed
    }, 1200);
  };

  const updateCartQuantity = (id: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.item.id === id && item.selectedSize === size) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.item.id === id && item.selectedSize === size)));
  };

  // Promo Code checking
  const checkPromoCode = () => {
    if (promoCode.trim().toUpperCase() === 'D&AD2025' || promoCode.trim().toUpperCase() === 'RAVENSBOURNE') {
      setAppliedPromo(true);
      setPromoDiscount(0.15); // 15% discount for student validators!
    } else {
      alert("Invalid Code. Try typing 'D&AD2025' or 'RAVENSBOURNE' for a student discount!");
    }
  };

  // Price math
  const subtotal = cart.reduce((total, item) => total + (item.item.price * item.quantity), 0);
  const discountAmount = subtotal * promoDiscount;
  const shippingCharge = subtotal > 100 ? 0 : 4.50;
  const totalAmount = subtotal - discountAmount + shippingCharge;

  // Custom listing submission
  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) {
      alert("Please fill in a valid outfit title and price.");
      return;
    }

    const priceNum = parseFloat(newPrice);
    if (isNaN(priceNum)) {
      alert("Please enter a valid listing price.");
      return;
    }

    // Set a matching stock visual based on Category
    let mockImg = "https://images.unsplash.com/photo-1542060748-10c28b629f6f?w=600&fit=crop&q=80"; // fallback
    if (newCategory === 'Jackets') {
      mockImg = "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&fit=crop&q=80";
    } else if (newCategory === 'Sweaters') {
      mockImg = "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&fit=crop&q=80";
    } else if (newCategory === 'Shoes') {
      mockImg = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&fit=crop&q=80";
    } else if (newCategory === 'Shirts') {
      mockImg = "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&fit=crop&q=80";
    } else if (newCategory === 'Pants') {
      mockImg = "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&fit=crop&q=80";
    }

    const newPrd: ShopItem = {
      id: `custom-${Date.now()}`,
      name: newTitle,
      price: priceNum,
      description: newDesc || "Authentic apparel listed via Depop Web Application prototype.",
      sellerName: "MyDepopCloset",
      sellerAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&fit=crop&q=80",
      likes: 1,
      category: newCategory,
      aesthetic: newAesthetic,
      image: mockImg,
      size: newSize,
      condition: newCondition,
      isUserUploaded: true
    };

    setProducts(prev => [newPrd, ...prev]);
    setShowListingForm(false);
    
    // reset Form variables
    setNewTitle('');
    setNewPrice('');
    setNewDesc('');
  };

  // Checkout submission
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingAddress || !shippingEmail || !shippingPostcode) {
      alert("Please fill in all shipping fields correctly.");
      return;
    }
    const simulatedId = `DEP-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(simulatedId);
    setOrderComplete(true);
    setCart([]); // wipe bag items on checkout completion
  };

  return (
    <div className="space-y-6 md:p-1" id="shop-view-root">
      {/* Top Banner with Quick Actions */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center" id="shop-banner">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-neutral-900 font-sans uppercase">DEPOP CIRCULAR OUTPOST</h2>
          <p className="text-xs text-neutral-500 font-sans">
            Demonstrating dual-sided listing capabilities, real-time cart sums, and student voucher mechanics.
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto" id="shop-quick-actions">
          <button 
            onClick={() => setShowListingForm(!showListingForm)}
            className="flex-1 md:flex-initial py-2.5 px-4 bg-orange-600 font-bold text-white text-xs rounded-xl hover:bg-orange-700 transition-all flex items-center justify-center gap-2 shadow-sm uppercase shrink-0"
            id="btn-list-clothes"
          >
            <Upload size={14} /> List Your Clothes
          </button>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex-1 md:flex-initial py-2.5 px-4 border border-neutral-300 font-bold hover:bg-neutral-50 rounded-xl text-neutral-700 text-xs transition-all flex items-center justify-center gap-2 relative shrink-0"
            id="btn-bag-toggle"
          >
            <ShoppingBag size={14} /> My Bag
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#E20020] text-white rounded-full flex items-center justify-center text-[10px] font-black border border-white pulse">
                {cart.reduce((s, it) => s + it.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Listing Overlay / Form */}
      <AnimatePresence>
        {showListingForm && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#FBF6F1] rounded-2xl p-6 border border-orange-200 shadow-inner grid grid-cols-1 md:grid-cols-2 gap-6"
            id="listing-form-container"
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 rounded bg-orange-100 text-orange-850 font-bold text-[10px] tracking-wider uppercase">SELLER OUTLET PROTOTYPE</span>
                <h3 className="text-lg font-black text-[#E20020] uppercase">UPLOAD TO MY DIGITAL CLOSET</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Enter items here to demonstrate how easy it is to upload your wardrobe into Depop's live shared marketplace database. 0% Commission applies during the campaign.
                </p>
              </div>

              <form onSubmit={handleCreateListing} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-700 uppercase">Item Title</label>
                    <input 
                      type="text" 
                      value={newTitle} 
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Vintage Faded Hoodie"
                      className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-700 uppercase">Price (£)</label>
                    <input 
                      type="number" 
                      value={newPrice} 
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="e.g. 45"
                      className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-700 uppercase">Description</label>
                  <textarea 
                    value={newDesc} 
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Describe aesthetics, distress, fabric weight..."
                    className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-orange-600 h-16"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-700 uppercase">Style Aesthetic</label>
                    <select 
                      value={newAesthetic}
                      onChange={(e: any) => setNewAesthetic(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border border-neutral-200 bg-white"
                    >
                      <option value="Y2K Vintage">Y2K Vintage</option>
                      <option value="Gorpcore">Gorpcore</option>
                      <option value="Grunge">Grunge</option>
                      <option value="Minimalist Block">Minimalist Block</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-700 uppercase">Category</label>
                    <select 
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border border-neutral-200 bg-white"
                    >
                      <option value="Jackets">Jackets</option>
                      <option value="Sweaters">Sweaters</option>
                      <option value="Pants">Pants</option>
                      <option value="Shirts">Shirts</option>
                      <option value="Shoes">Shoes</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-700 uppercase">Size</label>
                    <select 
                      value={newSize}
                      onChange={(e: any) => setNewSize(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border border-neutral-200 bg-white"
                    >
                      <option value="XS">XS</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="One Size">One Size</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-700 uppercase">Condition</label>
                    <select 
                      value={newCondition}
                      onChange={(e: any) => setNewCondition(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border border-neutral-200 bg-white"
                    >
                      <option value="Brand New">Brand New</option>
                      <option value="Like New">Like New</option>
                      <option value="Excellent">Excellent</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button 
                    type="submit" 
                    className="flex-1 py-2 px-4 bg-[#E20020] hover:bg-red-750 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Post Active Listing
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowListingForm(false)}
                    className="py-2 px-3 border border-neutral-300 hover:bg-neutral-100 rounded-xl text-xs font-semibold text-neutral-600"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            {/* Simulated Live preview box */}
            <div className="hidden md:flex flex-col justify-between p-6 bg-white rounded-2xl border border-neutral-100/50 relative overflow-hidden shadow-inner">
              <div className="space-y-1 border-b pb-2">
                <span className="text-[9px] font-mono tracking-wider uppercase text-neutral-400">MARKET PLACE PREVIEW</span>
                <h4 className="font-bold text-xs uppercase text-neutral-900">How buyers will spot you:</h4>
              </div>
              <div className="my-auto py-4 space-y-3">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-lg bg-neutral-200 animate-pulse flex items-center justify-center font-bold text-[#E20020] text-sm">
                    {newCategory.slice(0,3).toUpperCase()}
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-sm text-neutral-800">{newTitle || "Draft Garment Title"}</h5>
                    <p className="text-xs text-neutral-500">Condition: <span className="text-orange-600 font-semibold">{newCondition}</span> • Size: <span className="font-bold text-neutral-700">{newSize}</span></p>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-neutral-50 p-2 rounded-xl">
                  <span className="text-xs text-neutral-500 font-medium">Aesthetic Tag</span>
                  <span className="text-xs font-mono font-bold bg-neutral-900 text-white py-0.5 px-2 rounded-full">{newAesthetic}</span>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-500">Listed by GrailGarms_UK</span>
                <span className="font-black text-sm text-[#E20020]">£{newPrice || "0.00"}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Market Browse and Search Filters */}
      <div className="bg-white rounded-2xl p-4 border border-neutral-100 flex flex-col md:flex-row gap-4 items-center shadow-sm" id="shop-browser-nav">
        {/* Search */}
        <div className="relative w-full md:w-64" id="search-box">
          <Search className="absolute left-3.5 top-2.5 text-neutral-400" size={16} />
          <input 
            type="text" 
            placeholder="Search retro hoodies, cargos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-[#E20020]"
          />
        </div>

        {/* Filters Scrollable List */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto items-center" id="search-fit-tags">
          <span className="text-[10px] font-bold text-neutral-400 uppercase hidden lg:inline mr-2 flex-shrink-0">Style Aesthetic:</span>
          {aesthetics.map(a => (
            <button
              key={a}
              onClick={() => setSelectedAesthetic(a)}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${selectedAesthetic === a ? 'bg-[#E20020] text-white shadow-sm' : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border border-neutral-100'}`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Categories Grid (Interactive Row badges) */}
      <div className="flex gap-1 overflow-x-auto pb-1 max-w-full scrollbar-none" id="category-scroll-row">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`py-1 px-3 text-xs font-semibold rounded-md border shrink-0 transition-all ${selectedCategory === c ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50 bg-white'}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-neutral-100 space-y-2" id="empty-store">
          <Search size={40} className="text-neutral-300 mx-auto" />
          <h3 className="font-bold text-neutral-800 text-base">No Matching Outfits Found</h3>
          <p className="text-xs text-neutral-500">Try clearing your filters or search keywords to browse everything again.</p>
          <button 
            onClick={() => { setSelectedAesthetic('All'); setSelectedCategory('All'); setSearchQuery(''); }}
            className="py-1.5 px-4 bg-neutral-100 hover:bg-neutral-200 rounded-lg text-xs font-bold text-neutral-700"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="products-catalog-grid">
          {filteredProducts.map((prod) => (
            <motion.div 
              layout
              onClick={() => { setFocusedProduct(prod); setSelectedSize(prod.size); }}
              key={prod.id} 
              className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm cursor-pointer hover:shadow-md hover:border-neutral-200 transition-all flex flex-col justify-between group h-full"
              id={`prod-card-${prod.id}`}
            >
              {/* Product Visual Container */}
              <div className="relative aspect-square overflow-hidden bg-neutral-100 shrink-0">
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                />
                
                {/* Micro tags */}
                {prod.isUserUploaded && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-orange-600 text-white font-bold text-[8px] uppercase tracking-wider shadow-sm z-10">
                    My Listing
                  </span>
                )}
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-black/60 text-white font-bold text-[9px] uppercase tracking-wide backdrop-blur-sm z-10">
                  {prod.size}
                </span>

                {/* Like trigger button overlying */}
                <button
                  onClick={(e) => toggleLikeProduct(prod.id, e)}
                  className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md shadow-sm transition-all text-neutral-700 ${ (prod as any).hasLiked ? 'bg-rose-50 border border-rose-200 text-[#E20020]' : 'bg-white/80 border border-neutral-100 hover:bg-white'}`}
                >
                  <Heart size={14} fill={(prod as any).hasLiked ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Descriptions & price info */}
              <div className="p-3 flex-1 flex flex-col justify-between space-y-2">
                <div className="space-y-1">
                  {/* Seller name header */}
                  <div className="flex gap-1.5 items-center">
                    <img 
                      src={prod.sellerAvatar} 
                      alt={prod.sellerName}
                      referrerPolicy="no-referrer"
                      className="w-4.5 h-4.5 rounded-full object-cover flex-shrink-0"
                    />
                    <span className="text-[9px] font-bold text-neutral-500 truncate hover:text-neutral-900">{prod.sellerName}</span>
                  </div>

                  <h4 className="text-xs font-semibold text-neutral-800 tracking-tight leading-snug truncate group-hover:text-[#E20020] transition-colors">
                    {prod.name}
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    <span className="text-[8px] font-mono bg-neutral-100 text-neutral-600 py-0.5 px-1.5 rounded uppercase">
                      {prod.condition}
                    </span>
                    <span className="text-[8px] font-mono bg-[#EDD7E3] text-neutral-700 py-0.5 px-1.5 rounded uppercase">
                      {prod.aesthetic.slice(0, 12)}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-end pt-1 border-t border-dashed border-neutral-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-black text-neutral-950">£{prod.price}</span>
                    {prod.originalPrice && (
                      <span className="text-[10px] text-neutral-400 line-through">£{prod.originalPrice}</span>
                    )}
                  </div>
                  <span className="text-[9px] text-[#E20020] font-mono shrink-0 flex items-center gap-0.5">
                    ♥ {prod.likes}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Focus Product details Lightbox overlay */}
      <AnimatePresence>
        {focusedProduct && (
          <div key="lightbox-modal-overlay" className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm" id="shop-modal-box">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-2xl relative border border-neutral-100"
            >
              <button 
                onClick={() => setFocusedProduct(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/70 hover:bg-white text-neutral-700 flex items-center justify-center border border-neutral-100 shadow-sm"
              >
                <X size={16} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-square relative bg-neutral-100 md:h-full">
                  <img 
                    src={focusedProduct.image} 
                    alt={focusedProduct.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="bg-black/70 text-white font-mono text-[9px] uppercase tracking-widest font-bold py-1 px-2.5 rounded backdrop-blur-sm">
                      {focusedProduct.aesthetic}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <img 
                        src={focusedProduct.sellerAvatar} 
                        alt={focusedProduct.sellerName}
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-xs font-bold text-neutral-700 font-mono tracking-tight">{focusedProduct.sellerName}</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-black text-neutral-900 leading-snug uppercase tracking-tight">
                      {focusedProduct.name}
                    </h3>

                    <div className="flex gap-2">
                      <span className="text-[10px] bg-sky-50 text-sky-850 font-bold py-1 px-2 rounded-md uppercase">
                        Cond: {focusedProduct.condition}
                      </span>
                      <span className="text-[10px] bg-rose-50 text-rose-850 font-bold py-1 px-2 rounded-md uppercase">
                        Cat: {focusedProduct.category}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-600 leading-relaxed font-sans max-h-32 overflow-y-auto">
                      {focusedProduct.description}
                    </p>

                    {/* Sizing display */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-neutral-700 uppercase">
                        <span>Select Size:</span>
                        <span className="text-orange-600 font-bold">{selectedSize || "None Selected"}</span>
                      </div>
                      <div className="grid grid-cols-6 gap-1.5">
                        {sizes.map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setSelectedSize(sz)}
                            className={`p-1.5 rounded font-mono text-center text-xs border transition-all font-bold ${selectedSize === sz ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-white hover:bg-neutral-50 text-neutral-500 border-neutral-200'}`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions purchase button selection */}
                  <div className="pt-4 border-t border-neutral-100 flex gap-2 items-center">
                    <div className="flex-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-bold text-neutral-900">£{focusedProduct.price}</span>
                        {focusedProduct.originalPrice && (
                          <span className="text-xs text-neutral-400 line-through">£{focusedProduct.originalPrice}</span>
                        )}
                      </div>
                      <span className="text-[10px] text-neutral-400 italic">Free Shipping over £100</span>
                    </div>

                    <button
                      onClick={() => addToCart(focusedProduct, selectedSize)}
                      disabled={!selectedSize}
                      className={`py-3 px-6 rounded-xl font-bold text-xs flex items-center justify-center gap-2 uppercase tracking-tight shadow-md transition-all ${
                        selectedSize 
                          ? 'bg-[#E20020] text-white hover:bg-red-750' 
                          : 'bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed'
                      }`}
                    >
                      {modalSuccessMsg ? (
                        <>✔ Added To Bag</>
                      ) : (
                        <>
                          <ShoppingBag size={14} /> Add to Bag
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Slideout Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div key="cart-drawer-overlay" className="fixed inset-0 bg-black/60 z-50 flex justify-end" id="cart-drawer-element">
            {/* Click outside to close */}
            <div className="absolute inset-0 -z-10" onClick={() => setIsCartOpen(false)} />

            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="bg-white w-full max-w-sm h-full shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-4 border-b border-neutral-200 flex justify-between items-center bg-[#FBF6F1]">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={18} className="text-[#E20020]" />
                  <h3 className="font-bold text-neutral-900 uppercase text-sm tracking-tight">Shopping Bag</h3>
                  <span className="bg-[#E20020]/10 text-[#E20020] font-mono text-[9px] font-black py-0.5 px-2 rounded-full">
                    {cart.reduce((s, it) => s + it.quantity, 0)} Items
                  </span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="w-8 h-8 rounded-full hover:bg-neutral-200/50 flex justify-center items-center text-neutral-500"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Items Panel */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-64 flex flex-col justify-center items-center space-y-2 text-center text-neutral-400">
                    <ShoppingBag size={36} />
                    <p className="text-xs font-bold uppercase">Your bag is empty.</p>
                    <p className="text-[10px] text-neutral-400 max-w-xs">List outfits above or select fashion sizes to check them out here.</p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div key={`${item.item.id}-${item.selectedSize}`} className="flex gap-3 bg-neutral-50 p-3 rounded-xl border border-neutral-100">
                      <img 
                        src={item.item.image} 
                        alt={item.item.name} 
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 object-cover rounded-lg bg-neutral-100 flex-shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-neutral-800 text-xs tracking-tight line-clamp-1">
                            {item.item.name}
                          </h4>
                          <span className="inline-block py-0.5 px-1.5 rounded bg-neutral-200 text-neutral-700 font-semibold text-[8px] uppercase tracking-wider mt-0.5">
                            Size: {item.selectedSize}
                          </span>
                        </div>

                        {/* Quantity and removal */}
                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center gap-2 bg-white rounded-md border border-neutral-200 px-1.5 py-0.5 scale-90 -ml-1">
                            <button 
                              onClick={() => updateCartQuantity(item.item.id, item.selectedSize, -1)}
                              className="text-neutral-500 hover:text-neutral-800"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-xs font-bold text-neutral-800 font-mono select-none w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.item.id, item.selectedSize, 1)}
                              className="text-neutral-500 hover:text-neutral-800"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          
                          <div className="flex gap-2 items-center">
                            <span className="text-xs font-bold text-neutral-900">£{item.item.price * item.quantity}</span>
                            <button 
                              onClick={() => removeFromCart(item.item.id, item.selectedSize)}
                              className="text-neutral-400 hover:text-[#E20020]"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer Calculations */}
              {cart.length > 0 && (
                <div className="p-4 border-t border-neutral-200 space-y-4 bg-neutral-50">
                  {/* Promo Input */}
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Student promo e.g. D&AD2025"
                      value={promoCode}
                      disabled={appliedPromo}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 p-2 rounded-lg border border-neutral-200 text-xs focus:outline-none"
                    />
                    <button 
                      onClick={checkPromoCode}
                      disabled={appliedPromo}
                      className="py-1 px-3 bg-neutral-900 hover:bg-black text-white text-xs font-bold rounded-lg disabled:bg-emerald-600 shrink-0"
                    >
                      {appliedPromo ? "✔ 15% Off" : "Apply"}
                    </button>
                  </div>

                  {/* Calculations */}
                  <div className="space-y-1.5 text-xs font-medium border-b border-dashed border-neutral-200 pb-3">
                    <div className="flex justify-between text-neutral-500">
                      <span>Subtotal</span>
                      <span>£{subtotal.toFixed(2)}</span>
                    </div>
                    {appliedPromo && (
                      <div className="flex justify-between text-emerald-600 font-bold">
                        <span>Ravensbourne Discount (15%)</span>
                        <span>-£{discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-500">
                      <span>Shipping Fee</span>
                      <span>{shippingCharge === 0 ? "FREE" : `£${shippingCharge.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-base font-black text-neutral-950 pt-1">
                      <span>Total Invoice</span>
                      <span>£{totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Move to checkout button */}
                  <button 
                    onClick={() => { setIsCartOpen(false); setIsCheckingOut(true); }}
                    className="w-full py-3 bg-[#E20020] hover:bg-neutral-900 text-white font-bold rounded-xl text-xs flex justify-center items-center gap-1.5 shadow-md uppercase tracking-tight"
                  >
                    Go To Billing Details <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Screen Overlay */}
      <AnimatePresence>
        {isCheckingOut && (
          <div key="checkout-screen-overlay" className="fixed inset-0 bg-neutral-600/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm" id="checkout-root">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-xl p-8 relative border border-neutral-100"
            >
              <button 
                onClick={() => setIsCheckingOut(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-neutral-100 flex justify-center items-center text-neutral-500 border border-neutral-200"
              >
                <X size={16} />
              </button>

              {!orderComplete ? (
                <div className="space-y-6">
                  <div className="space-y-1 border-b pb-2">
                    <span className="inline-block px-1.5 py-0.5 rounded bg-[#EDD7E3] text-[#92003F] font-bold text-[8.5px] tracking-wide uppercase">W3C Compliant Checkout</span>
                    <h3 className="text-xl font-bold text-neutral-900 tracking-tight uppercase">SHIPPING & SECURE OUTLET CHECKOUT</h3>
                  </div>

                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div className="space-y-3">
                      <div className="space-y-1 font-sans">
                        <label className="text-[10px] font-bold text-neutral-700 uppercase">1. Delivery Full Name</label>
                        <input 
                          type="text" 
                          value={shippingName}
                          onChange={(e) => setShippingName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:ring-1 focus:ring-[#E20020]"
                          required
                        />
                      </div>

                      <div className="space-y-1 font-sans">
                        <label className="text-[10px] font-bold text-neutral-700 uppercase">2. Checkout Contact Email</label>
                        <input 
                          type="email" 
                          value={shippingEmail}
                          onChange={(e) => setShippingEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:ring-1 focus:ring-[#E20020]"
                          required
                        />
                      </div>

                      <div className="space-y-1 font-sans">
                        <label className="text-[10px] font-bold text-neutral-700 uppercase">3. Delivery Address</label>
                        <input 
                          type="text" 
                          value={shippingAddress}
                          onChange={(e) => setShippingAddress(e.target.value)}
                          placeholder="64 Cheshire Street"
                          className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:ring-1 focus:ring-[#E20020]"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 font-sans">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-neutral-700 uppercase">City</label>
                          <input 
                            type="text" 
                            value={shippingCity}
                            onChange={(e) => setShippingCity(e.target.value)}
                            placeholder="London"
                            className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:ring-1 focus:ring-[#E20020]"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-neutral-700 uppercase">Postcode</label>
                          <input 
                            type="text" 
                            value={shippingPostcode}
                            onChange={(e) => setShippingPostcode(e.target.value)}
                            placeholder="E2 6EH"
                            className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:ring-1 focus:ring-[#E20020]"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#FBF6F1] p-4 rounded-2xl border border-neutral-100 flex justify-between items-center select-none mt-2">
                      <div className="space-y-1">
                        <p className="text-[9px] font-mono tracking-wider text-neutral-500 uppercase">DEMO GATEWAY CHECKOUT</p>
                        <p className="text-xs text-neutral-600 font-semibold uppercase">Total Due: <span className="font-bold text-neutral-900">£{totalAmount.toFixed(2)}</span></p>
                      </div>
                      <span className="text-[10px] font-extrabold text-[#E20520] font-mono uppercase">SECURED BY WEB PORTAL</span>
                    </div>

                    <div className="pt-2 flex gap-4">
                      <button 
                        type="submit"
                        className="flex-1 py-3 bg-[#E20020] hover:bg-neutral-900 text-white font-bold rounded-xl text-xs flex justify-center items-center gap-1.5 shadow-md uppercase tracking-tight"
                      >
                        ✔ Complete Payment
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                /* CHECKOUT SUCCESS AND TIMELINE ANIMATIONS */
                <div className="text-center py-6 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2 animate-bounce">
                    <CheckCircle size={36} />
                  </div>
                  <div className="space-y-2">
                    <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[9px] font-black uppercase">PAYMENT TRANSFERRED</span>
                    <h4 className="text-2xl font-black text-neutral-900 uppercase tracking-tight">ORDER SUCCESSFULLY SUBMITTED</h4>
                    <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
                      Thank you for purchasing on Depop Web, {shippingName}! Your order has been securely validated and structured in compliance with the Ravensbourne DIM22104 curriculum metrics.
                    </p>
                  </div>

                  <div className="bg-neutral-50 p-4 rounded-xl max-w-sm mx-auto space-y-2 text-xs text-left" id="order-specifications">
                    <div className="flex justify-between border-b pb-1">
                      <span className="text-neutral-500">Order Reference</span>
                      <span className="font-mono font-bold text-neutral-900">{orderId}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1">
                      <span className="text-neutral-500">Destination Adrs</span>
                      <span className="font-bold text-neutral-900 truncate max-w-xs">{shippingAddress}, {shippingCity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Invoice Total</span>
                      <span className="font-bold text-[#E20020]">£{totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Shipment milestones */}
                  <div className="max-w-xs mx-auto space-y-2 font-mono text-left pt-2">
                    <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Tracking Timeline</h5>
                    <div className="space-y-3.5 relative pl-4 border-l border-neutral-200">
                      <div className="relative">
                        <div className="absolute -left-[20.5px] top-1 w-2.5 h-2.5 rounded-full bg-[#E20020] border-2 border-white" />
                        <p className="text-[10px] font-bold text-neutral-800">14:22 UTC - ORDER INVOICED</p>
                        <p className="text-[9px] text-neutral-500">Validated with student promotional parameters.</p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[20.5px] top-1 w-2.5 h-2.5 rounded-full bg-orange-500 border-2 border-white animate-pulse" />
                        <p className="text-[10px] font-bold text-neutral-800">PENDING - WAREHOUSE PICKUP</p>
                        <p className="text-[9px] text-neutral-500">Preparing transit documents to Cheshire Street.</p>
                      </div>
                    </div>
                  </div>

                  <hr className="border-neutral-100" />

                  <button 
                    onClick={() => {
                      setIsCheckingOut(false);
                      setOrderComplete(false);
                      onSuccess(); // triggers special success checklist back to App context!
                    }}
                    className="py-2.5 px-6 bg-neutral-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-all shadow-md uppercase"
                  >
                    Return to Browse Shop
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
