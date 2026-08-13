import "./index.css";
import { RESTAURANT_INFO, FEATURED_ITEMS, MENU_ITEMS, LIMITED_TIME_DEALS, TESTIMONIALS } from "./data.js";

// ==========================================
// GLOBALS & HELPER UTILITIES
// ==========================================
const formatNaira = (num) => {
  return "₦" + num.toLocaleString("en-NG");
};

// Handle Lucide Icons in dynamically loaded HTML
const refreshIcons = () => {
  if (typeof window.lucide !== "undefined") {
    window.lucide.createIcons();
  }
};

// ==========================================
// APPLICATION STATE
// ==========================================
let activeTab = "home";
let selectedCategory = "All";
let menuSearchQuery = "";
let currentTestimonialIndex = 0;
let cart = JSON.parse(localStorage.getItem("genesis_cart_draft") || "[]");

// Reservation Form temporary state
let selectedReservationTime = "12:00 PM";
let selectedReservationOccasion = "Just Dining";

// Chat Assistant Messages History
let chatMessages = [
  {
    id: "welcome",
    sender: "bot",
    content: "Welcome to Genesis GRA AI Party Advisor! 🌟\nNeed a budget estimate or custom menu for 50 people or an intimate birthday? Ask me anything!",
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }
];

// ==========================================
// TAB TRANSITIONS & INITIALIZATION
// ==========================================
const switchTab = (tab) => {
  activeTab = tab;

  // Toggle active views
  document.querySelectorAll(".tab-view").forEach((view) => {
    view.classList.add("hidden");
  });
  const activeView = document.getElementById(`tab-${tab}-view`);
  if (activeView) {
    activeView.classList.remove("hidden");
  }

  // Toggle Desktop Navbar active styling
  document.querySelectorAll(".nav-tab-btn").forEach((btn) => {
    btn.className = "nav-tab-btn px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer text-amber-100/80 hover:text-white hover:bg-white/5";
  });
  const activeDeskBtn = document.getElementById(`nav-btn-${tab}`);
  if (activeDeskBtn) {
    activeDeskBtn.className = "nav-tab-btn px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer bg-[#e35d21] text-white shadow-md shadow-orange-500/10";
  }

  // Toggle Mobile Drawer active styling
  document.querySelectorAll(".nav-tab-btn-mob").forEach((btn) => {
    btn.className = "nav-tab-btn-mob w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all text-amber-100/90 hover:text-white hover:bg-white/5";
  });
  const activeMobBtn = document.getElementById(`mob-btn-${tab}`);
  if (activeMobBtn) {
    activeMobBtn.className = "nav-tab-btn-mob w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all bg-[#e35d21] text-white";
  }

  // Smooth scroll up
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Initialize Event Listeners for Headers and Navigation Tabs
const setupNavbarListeners = () => {
  const tabs = ["home", "menu", "catering", "reservation", "contact"];
  
  tabs.forEach((tab) => {
    // Desktop Nav
    const deskBtn = document.getElementById(`nav-btn-${tab}`);
    if (deskBtn) {
      deskBtn.addEventListener("click", () => {
        switchTab(tab);
        closeMobileDrawer();
      });
    }
    // Mobile Nav
    const mobBtn = document.getElementById(`mob-btn-${tab}`);
    if (mobBtn) {
      mobBtn.addEventListener("click", () => {
        switchTab(tab);
        closeMobileDrawer();
      });
    }
  });

  // Footer navigation
  document.querySelectorAll(".footer-nav-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const targetTab = e.currentTarget.getAttribute("data-tab");
      if (targetTab) switchTab(targetTab);
    });
  });

  // Footer menu category navigation
  document.querySelectorAll(".footer-menu-cat-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const targetCat = e.currentTarget.getAttribute("data-cat");
      if (targetCat) {
        selectedCategory = targetCat;
        switchTab("menu");
        renderCategoryPills();
        renderMenuGrid();
      }
    });
  });

  // Logo Navigation to Home
  const logo = document.getElementById("brand-logo");
  if (logo) {
    logo.addEventListener("click", () => {
      switchTab("home");
    });
  }
  const footerLogo = document.getElementById("footer-logo");
  if (footerLogo) {
    footerLogo.addEventListener("click", () => {
      switchTab("home");
    });
  }

  // Header quick View Menu / WhatsApp links
  const headerViewMenu = document.getElementById("view-menu-header-btn");
  if (headerViewMenu) {
    headerViewMenu.addEventListener("click", () => {
      switchTab("menu");
    });
  }
  const mobViewMenu = document.getElementById("view-menu-mob-btn");
  if (mobViewMenu) {
    mobViewMenu.addEventListener("click", () => {
      switchTab("menu");
    });
  }
  const headerWa = document.getElementById("wa-header-btn");
  if (headerWa) {
    headerWa.addEventListener("click", () => {
      const text = encodeURIComponent(`Hello Genesis Restaurant GRA! I would like to make an inquiry.`);
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }
  const mobWa = document.getElementById("wa-mob-btn");
  if (mobWa) {
    mobWa.addEventListener("click", () => {
      const text = encodeURIComponent(`Hello Genesis Restaurant GRA! I would like to make an inquiry.`);
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }

  // Mobile menu button toggle
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileDrawer.classList.toggle("hidden");
    });
  }
};

const closeMobileDrawer = () => {
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileDrawer) {
    mobileDrawer.classList.add("hidden");
  }
};

// ==========================================
// TESTIMONIALS SLIDER ENGINE
// ==========================================
const renderTestimonials = () => {
  const testCard = document.getElementById("testimonial-card");
  const textElem = document.getElementById("testimonial-text");
  const avatarElem = document.getElementById("testimonial-avatar");
  const nameElem = document.getElementById("testimonial-name");
  const dateElem = document.getElementById("testimonial-date");
  const starsElem = document.getElementById("testimonial-stars");
  const dotsContainer = document.getElementById("testimonial-dots-container");

  if (!testCard || !textElem || !avatarElem || !nameElem || !dateElem || !starsElem || !dotsContainer) return;

  const current = TESTIMONIALS[currentTestimonialIndex];

  // Set Content
  textElem.textContent = `"${current.comment}"`;
  avatarElem.src = current.avatar;
  avatarElem.alt = current.name;
  nameElem.textContent = current.name;
  dateElem.textContent = current.date;
  starsElem.textContent = "★".repeat(current.rating);

  // Render selection dots
  dotsContainer.innerHTML = TESTIMONIALS.map((_, idx) => {
    const activeClass = idx === currentTestimonialIndex ? "bg-[#e35d21] w-6" : "bg-[#e35d21]/20 hover:bg-[#e35d21]/40 w-2.5";
    return `<button class="testimonial-dot-btn h-2.5 ${activeClass} rounded-full transition-all duration-300 cursor-pointer" data-index="${idx}"></button>`;
  }).join("");

  // Attach dot action listeners
  document.querySelectorAll(".testimonial-dot-btn").forEach((dot) => {
    dot.addEventListener("click", (e) => {
      const index = parseInt(e.currentTarget.getAttribute("data-index") || "0");
      currentTestimonialIndex = index;
      renderTestimonials();
    });
  });
};

const startTestimonialsAutoplay = () => {
  setInterval(() => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % TESTIMONIALS.length;
    renderTestimonials();
  }, 5500);
};

// ==========================================
// SHOPPING CART CONTROLLER
// ==========================================
const getCartCount = () => {
  return cart.reduce((total, c) => total + c.quantity, 0);
};

const getCartTotal = () => {
  return cart.reduce((total, c) => total + c.item.price * c.quantity, 0);
};

const updateCartUI = () => {
  localStorage.setItem("genesis_cart_draft", JSON.stringify(cart));

  const totalItems = getCartCount();
  const subTotal = getCartTotal();

  // Elements for Badges
  const deskTrigger = document.getElementById("cart-trigger-desktop");
  const mobTrigger = document.getElementById("cart-trigger-mobile");
  const deskBadge = document.getElementById("cart-badge-desktop");
  const mobBadge = document.getElementById("cart-badge-mobile");
  const drawerBadge = document.getElementById("cart-drawer-badge");

  if (deskTrigger && mobTrigger && deskBadge && mobBadge && drawerBadge) {
    if (totalItems > 0) {
      deskTrigger.classList.remove("hidden");
      mobTrigger.classList.remove("hidden");
      deskBadge.textContent = totalItems.toString();
      mobBadge.textContent = totalItems.toString();
    } else {
      deskTrigger.classList.add("hidden");
      mobTrigger.classList.add("hidden");
    }
    drawerBadge.textContent = `${totalItems} items`;
  }

  // Populate Items list inside Cart Drawer
  const itemsList = document.getElementById("cart-drawer-items-list");
  const drawerFooter = document.getElementById("cart-drawer-footer");
  const totalDisplay = document.getElementById("cart-drawer-total");

  if (itemsList && drawerFooter && totalDisplay) {
    if (totalItems > 0) {
      drawerFooter.classList.remove("hidden");
      totalDisplay.textContent = formatNaira(subTotal);

      itemsList.innerHTML = cart.map(({ item, quantity }) => `
        <div class="flex items-center gap-3 py-3 border-b border-orange-50 animate-fade-in">
          <img 
            src="${item.image}" 
            class="w-16 h-16 rounded-xl object-cover border border-orange-100" 
            alt="${item.name}" 
            referrerPolicy="no-referrer"
          />
          <div class="flex-grow space-y-1">
            <h4 class="text-xs font-bold text-red-950">${item.name}</h4>
            <p class="text-[10px] text-amber-950/60 font-mono">${formatNaira(item.price)} each</p>
            
            <div class="flex items-center gap-2 pt-1">
              <button 
                class="cart-qty-minus w-5 h-5 bg-orange-50 text-[#e35d21] border border-orange-100 rounded flex items-center justify-center cursor-pointer text-[10px]"
                data-id="${item.id}"
              >
                -
              </button>
              <span class="text-xs font-mono font-bold text-red-950 px-1">${quantity}</span>
              <button 
                class="cart-qty-plus w-5 h-5 bg-orange-50 text-[#e35d21] border border-orange-100 rounded flex items-center justify-center cursor-pointer text-[10px]"
                data-id="${item.id}"
              >
                +
              </button>
            </div>
          </div>
          
          <button 
            class="cart-remove-item p-2 text-amber-900/40 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
            data-id="${item.id}"
            aria-label="Delete Item"
          >
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `).join("");

      // Bind Drawer Quantity buttons
      document.querySelectorAll(".cart-qty-minus").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = e.currentTarget.getAttribute("data-id");
          if (id) updateQuantity(id, -1);
        });
      });
      document.querySelectorAll(".cart-qty-plus").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = e.currentTarget.getAttribute("data-id");
          if (id) updateQuantity(id, 1);
        });
      });
      document.querySelectorAll(".cart-remove-item").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = e.currentTarget.getAttribute("data-id");
          if (id) removeFromCart(id);
        });
      });

    } else {
      // Empty draft
      drawerFooter.classList.add("hidden");
      itemsList.innerHTML = `
        <div class="text-center py-24 space-y-3">
          <span class="text-4xl block">🛒</span>
          <p class="text-sm font-bold text-red-950">Your order draft is empty</p>
          <p class="text-xs text-amber-950/60">Browse our menu and tap "Order" to design your meal list!</p>
          <button 
            id="empty-cart-go-menu-btn"
            class="bg-[#e35d21] text-white text-xs font-bold px-6 py-2.5 rounded-full mt-2 cursor-pointer"
          >
            Go to Menu
          </button>
        </div>
      `;

      const goMenu = document.getElementById("empty-cart-go-menu-btn");
      if (goMenu) {
        goMenu.addEventListener("click", () => {
          toggleCartDrawer(false);
          switchTab("menu");
        });
      }
    }
  }

  // Sync menu list indicators if active
  if (activeTab === "menu") {
    renderMenuGrid();
  }

  refreshIcons();
};

const addToCart = (item) => {
  const existing = cart.find(c => c.item.id === item.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ item, quantity: 1 });
  }
  updateCartUI();
};

const updateQuantity = (id, delta) => {
  const target = cart.find(c => c.item.id === id);
  if (target) {
    target.quantity += delta;
    if (target.quantity <= 0) {
      cart = cart.filter(c => c.item.id !== id);
    }
    updateCartUI();
  }
};

const removeFromCart = (id) => {
  cart = cart.filter(c => c.item.id !== id);
  updateCartUI();
};

const clearCart = () => {
  cart = [];
  updateCartUI();
};

// Toggle Cart Drawer Overlay
const toggleCartDrawer = (open) => {
  const backdrop = document.getElementById("cart-drawer-backdrop");
  const container = document.getElementById("cart-drawer-container");

  if (!backdrop || !container) return;

  if (open) {
    backdrop.classList.remove("hidden");
    setTimeout(() => {
      container.classList.remove("translate-x-full");
    }, 10);
  } else {
    container.classList.add("translate-x-full");
    setTimeout(() => {
      backdrop.classList.add("hidden");
    }, 300);
  }
};

const setupCartTriggerListeners = () => {
  const closeBtn = document.getElementById("cart-drawer-close");
  const backdrop = document.getElementById("cart-drawer-backdrop");
  const dTrigger = document.getElementById("cart-trigger-desktop");
  const mTrigger = document.getElementById("cart-trigger-mobile");

  if (closeBtn) closeBtn.addEventListener("click", () => toggleCartDrawer(false));
  if (backdrop) backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) toggleCartDrawer(false);
  });

  if (dTrigger) dTrigger.addEventListener("click", () => toggleCartDrawer(true));
  if (mTrigger) mTrigger.addEventListener("click", () => toggleCartDrawer(true));

  // Cart Drawer actions (Clear & Checkout)
  const clearBtn = document.getElementById("cart-clear-draft-btn");
  if (clearBtn) clearBtn.addEventListener("click", clearCart);

  const checkoutBtn = document.getElementById("cart-whatsapp-checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const total = getCartTotal();
      const invoiceHeader = `*GENESIS RESTAURANT GRA ORDER BRIEF*\n----------------------------------------\n`;
      const invoiceBody = cart.map(c => `• ${c.item.name} (x${c.quantity}) — ${formatNaira(c.item.price * c.quantity)}`).join("\n");
      const invoiceFooter = `\n----------------------------------------\n*Subtotal:* ${formatNaira(total)}\n\n_Please confirm the availability for direct dispatch and delivery._`;
      
      const text = encodeURIComponent(invoiceHeader + invoiceBody + invoiceFooter);
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }
};

// ==========================================
// HOME TAB ELEMENT GENERATORS & EVENTS
// ==========================================
const renderHomeTabDynamicContent = () => {
  // 1. Deals Generator
  const dealsGrid = document.getElementById("deals-grid-container");
  if (dealsGrid) {
    dealsGrid.innerHTML = LIMITED_TIME_DEALS.map((deal) => {
      const savingsVal = deal.savings;
      const isQuick = deal.badgeType === "quick_serve";
      const isDate = deal.badgeType === "date_night";
      const badgeClass = isQuick ? "bg-cyan-600/10 text-cyan-600" : isDate ? "bg-red-600/10 text-red-500" : "bg-[#e35d21]/10 text-[#e35d21]";

      return `
        <div class="bg-white border border-[#e35d21]/5 rounded-3xl p-6 space-y-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
          <div class="space-y-4">
            <div class="relative h-44 rounded-2xl overflow-hidden shadow-inner">
              <img src="${deal.image}" class="w-full h-full object-cover" alt="${deal.name}" referrerPolicy="no-referrer" />
              <span class="absolute top-3 left-3 text-[9px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full border border-[#e35d21]/25 ${badgeClass} backdrop-blur">
                ${deal.badge}
              </span>
            </div>

            <div class="space-y-1">
              <h4 class="text-base font-serif font-black text-red-950">${deal.name}</h4>
              <p class="text-xs text-amber-950/60 leading-relaxed font-sans">${deal.description}</p>
            </div>
          </div>

          <div class="space-y-4 pt-3 border-t border-orange-50">
            <div class="flex items-center justify-between">
              <div>
                <span class="text-[10px] text-amber-950/40 line-through font-mono block">${formatNaira(deal.originalPrice)}</span>
                <span class="text-lg font-mono font-black text-[#e35d21] block">${formatNaira(deal.price)}</span>
              </div>
              <span class="bg-green-100 border border-green-200 text-green-700 text-[9px] font-mono font-extrabold px-2 py-0.5 rounded uppercase">
                Save ${formatNaira(savingsVal)}
              </span>
            </div>

            <button 
              class="claim-deal-btn w-full bg-[#faf6f2] hover:bg-[#e35d21] hover:text-white text-[#e35d21] text-xs font-bold py-3 rounded-xl transition cursor-pointer text-center flex items-center justify-center gap-1.5"
              data-id="${deal.id}"
            >
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              <span>Claim Deal</span>
            </button>
          </div>
        </div>
      `;
    }).join("");

    // Claim deal event
    document.querySelectorAll(".claim-deal-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        const deal = LIMITED_TIME_DEALS.find(d => d.id === id);
        if (deal) {
          // Add custom deal item into cart
          const customItem = {
            id: deal.id,
            name: `${deal.name} (Combo Deal)`,
            description: deal.description,
            price: deal.price,
            category: "Deals",
            image: deal.image
          };
          addToCart(customItem);
          toggleCartDrawer(true);
        }
      });
    });
  }

  // 2. Featured items on Home Page
  const featuredGrid = document.getElementById("featured-grid-container");
  if (featuredGrid) {
    featuredGrid.innerHTML = FEATURED_ITEMS.map((item) => {
      return `
        <div class="bg-white border border-[#e35d21]/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
          <div class="relative h-44 overflow-hidden">
            <img src="${item.image}" class="w-full h-full object-cover transform group-hover:scale-102 transition duration-500" alt="${item.name}" referrerPolicy="no-referrer" />
            <div class="absolute top-3 left-3 flex gap-2">
              ${item.isPopular ? `<span class="bg-[#e35d21] text-white text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase">Popular</span>` : ""}
              <span class="bg-[#1c110c]/80 text-white backdrop-blur text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase">${item.category}</span>
            </div>
          </div>
          <div class="p-5 flex-grow flex flex-col justify-between space-y-4">
            <div class="space-y-1 text-left">
              <h3 class="text-sm font-bold text-[#1c110c] group-hover:text-orange-500 transition-colors">${item.name}</h3>
              <p class="text-xs text-amber-950/60 leading-relaxed font-sans line-clamp-3">${item.description}</p>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-orange-50">
              <span class="text-sm font-mono font-black text-[#1c110c]">${formatNaira(item.price)}</span>
              <button 
                class="featured-add-to-cart-btn bg-[#e35d21] hover:bg-[#c94d18] text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition cursor-pointer flex items-center gap-1"
                data-id="${item.id}"
              >
                <i data-lucide="plus" class="w-3 h-3"></i>
                <span>Order</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    // Order featured buttons
    document.querySelectorAll(".featured-add-to-cart-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        const item = FEATURED_ITEMS.find(i => i.id === id);
        if (item) {
          addToCart(item);
          toggleCartDrawer(true);
        }
      });
    });
  }

  // Home Page Menu & Catering buttons
  const exploreMenuBtn = document.getElementById("hero-btn-menu");
  if (exploreMenuBtn) {
    exploreMenuBtn.addEventListener("click", () => switchTab("menu"));
  }
  const bookTableBtn = document.getElementById("hero-btn-table");
  if (bookTableBtn) {
    bookTableBtn.addEventListener("click", () => switchTab("reservation"));
  }
  const footerBtnExploreMenu = document.getElementById("featured-explore-all-btn");
  if (footerBtnExploreMenu) {
    footerBtnExploreMenu.addEventListener("click", () => switchTab("menu"));
  }

  const cateringExploreBtn = document.getElementById("home-catering-cta-btn");
  if (cateringExploreBtn) {
    cateringExploreBtn.addEventListener("click", () => switchTab("catering"));
  }
  const cateringWaBtn = document.getElementById("home-catering-wa-btn");
  if (cateringWaBtn) {
    cateringWaBtn.addEventListener("click", () => {
      const text = encodeURIComponent(`Hello Genesis Restaurant! I'm planning a custom party and would like some catering advice.`);
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }
};

// ==========================================
// MENU PAGE FILTERING & DRAW ENGINE
// ==========================================
const renderCategoryPills = () => {
  const container = document.getElementById("category-pills-container");
  if (!container) return;

  const categories = ["All", "Rice", "Chicken", "Snacks", "Drinks"];

  container.innerHTML = categories.map((cat) => {
    const isActive = cat === selectedCategory;
    const styleClass = isActive 
      ? "bg-[#e35d21] text-white font-bold" 
      : "bg-white border border-[#e35d21]/15 text-amber-950 hover:bg-orange-50";

    return `
      <button 
        class="menu-cat-pill-btn px-5 py-2 rounded-full text-xs font-bold transition duration-150 cursor-pointer ${styleClass}"
        data-cat="${cat}"
      >
        ${cat === "All" ? "All Items" : cat}
      </button>
    `;
  }).join("");

  // Category selection listeners
  document.querySelectorAll(".menu-cat-pill-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const cat = e.currentTarget.getAttribute("data-cat") || "All";
      selectedCategory = cat;
      renderCategoryPills();
      renderMenuGrid();
    });
  });
};

const renderMenuGrid = () => {
  const grid = document.getElementById("menu-items-grid");
  const emptyState = document.getElementById("menu-empty-state");

  if (!grid || !emptyState) return;

  // Filter items
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchSearch = item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) || 
                        item.description.toLowerCase().includes(menuSearchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  grid.innerHTML = filtered.map((item) => {
    const currentQtyInCart = cart.find(c => c.item.id === item.id)?.quantity || 0;

    // Build Action element
    let actionHTML = "";
    if (currentQtyInCart > 0) {
      actionHTML = `
        <div class="flex items-center gap-1.5 bg-orange-50 px-2 py-1 rounded-full border border-orange-200">
          <button 
            class="menu-grid-qty-minus w-5 h-5 bg-white text-[#e35d21] hover:bg-[#e35d21] hover:text-white rounded-full flex items-center justify-center transition cursor-pointer text-xs font-bold"
            data-id="${item.id}"
          >
            -
          </button>
          <span class="text-xs font-mono font-bold px-1 text-red-950">${currentQtyInCart}</span>
          <button 
            class="menu-grid-qty-plus w-5 h-5 bg-white text-[#e35d21] hover:bg-[#e35d21] hover:text-white rounded-full flex items-center justify-center transition cursor-pointer text-xs font-bold"
            data-id="${item.id}"
          >
            +
          </button>
        </div>
      `;
    } else {
      actionHTML = `
        <button
          class="menu-grid-order-btn bg-[#e35d21] hover:bg-[#c94d18] text-white text-xs font-bold px-4 py-2 rounded-full transition cursor-pointer flex items-center gap-1"
          data-id="${item.id}"
        >
          <i data-lucide="plus" class="w-3.5 h-3.5"></i>
          <span>Order</span>
        </button>
      `;
    }

    return `
      <div 
        class="bg-white border border-[#e35d21]/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group animate-fade-in"
      >
        <div class="relative h-48 overflow-hidden">
          <img 
            src="${item.image}" 
            class="w-full h-full object-cover transform group-hover:scale-102 transition duration-500" 
            alt="${item.name}" 
            referrerPolicy="no-referrer"
          />
          
          <!-- Badges -->
          <div class="absolute top-3 left-3 flex gap-2">
            ${item.isPopular ? `
              <span class="bg-[#e35d21] text-white text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                Popular
              </span>
            ` : ""}
            <span class="bg-[#1c110c]/80 text-white backdrop-blur text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase">
              ${item.category}
            </span>
          </div>

          ${item.spicyLevel !== undefined && item.spicyLevel > 0 ? `
            <span class="absolute top-3 right-3 bg-red-600/10 border border-red-600/35 text-white backdrop-blur text-[8px] font-mono font-bold px-2 py-0.5 rounded flex items-center gap-0.5">
              ${"🌶️".repeat(item.spicyLevel)}
            </span>
          ` : ""}
        </div>

        <div class="p-5 flex-grow flex flex-col justify-between space-y-4">
          <div class="space-y-1 text-left">
            <h3 class="text-base font-bold text-[#1c110c] group-hover:text-orange-500 transition-colors">
              ${item.name}
            </h3>
            <p class="text-xs text-amber-950/60 leading-relaxed font-sans line-clamp-3">
              ${item.description}
            </p>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-orange-50">
            <span class="text-base font-mono font-black text-[#1c110c]">
              ${formatNaira(item.price)}
            </span>

            ${actionHTML}
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Attach card incrementer and order listeners
  document.querySelectorAll(".menu-grid-order-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-id");
      const item = MENU_ITEMS.find(i => i.id === id);
      if (item) {
        addToCart(item);
      }
    });
  });
  document.querySelectorAll(".menu-grid-qty-minus").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-id");
      if (id) {
        updateQuantity(id, -1);
      }
    });
  });
  document.querySelectorAll(".menu-grid-qty-plus").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-id");
      if (id) {
        updateQuantity(id, 1);
      }
    });
  });

  refreshIcons();
};

const setupMenuTabSearch = () => {
  const searchInput = document.getElementById("menu-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      menuSearchQuery = e.currentTarget.value;
      renderMenuGrid();
    });
  }
};

// ==========================================
// CATERING TAB SPECIAL EVENTS & ACCORDIONS
// ==========================================
const renderFAQs = () => {
  const faqContainer = document.getElementById("faqs-accordion-container");
  if (!faqContainer) return;

  const faqs = [
    { q: "How far in advance should I book?", a: "For large buffet catering and custom premium event setups, we highly recommend booking at least 7 to 14 days in advance. For simple Jollof Celebration Coolers, a 48-hour notice is perfect!" },
    { q: "Do you deliver outside GRA, Port Harcourt?", a: "Yes! We cater and deliver menus across the entirety of Port Harcourt and surrounding areas in Rivers State. Distance delivery fees apply depending on the venue location." },
    { q: "Can I customize the menu?", a: "Absolutely! Every single catering package can be customized to swap dishes, incorporate traditional native soups, or adjust spice levels." },
    { q: "Is there a minimum guest count?", a: "Our Starter Pack is suitable for small groups of 10-15. Our Classic Buffet packages are designed to accommodate a minimum guest list of 50 people." },
    { q: "Do you provide serving staff?", a: "Yes, our Classic Buffet and Premium packages come with professional, uniformed serving staff, chafing dishes, premium table setups, and thorough post-event cleanups." }
  ];

  let openIndex = null;

  const draw = () => {
    faqContainer.innerHTML = faqs.map((faq, idx) => {
      const isOpen = idx === openIndex;
      return `
        <div class="bg-white border border-[#e35d21]/5 rounded-xl overflow-hidden shadow-sm">
          <button
            class="faq-toggle-btn w-full px-6 py-4 text-left font-bold text-xs sm:text-sm text-amber-950 flex justify-between items-center hover:bg-orange-50/40 cursor-pointer"
            data-index="${idx}"
          >
            <span>${faq.q}</span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-orange-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}"></i>
          </button>
          ${isOpen ? `
            <div class="px-6 pb-5 pt-1 text-xs text-amber-950/70 font-sans leading-relaxed border-t border-orange-50 animate-fade-in">
              ${faq.a}
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    // Attach click listeners to toggles
    document.querySelectorAll(".faq-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const idx = parseInt(e.currentTarget.getAttribute("data-index") || "0");
        openIndex = openIndex === idx ? null : idx;
        draw();
      });
    });

    refreshIcons();
  };

  draw();
};

const setupCateringFormsAndCTAs = () => {
  // Quote pricing card click scrolls to Quote Box and pre-selects package interest
  document.querySelectorAll(".quote-pckg-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const pckg = e.currentTarget.getAttribute("data-package") || "Starter Pack";
      const selectElem = document.getElementById("cat-form-package");
      if (selectElem) {
        selectElem.value = pckg;
      }
      const formBox = document.getElementById("catering-form-box");
      if (formBox) {
        formBox.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Main Request Quote button at top of catering tab
  const quoteBtn = document.getElementById("catering-quote-btn");
  if (quoteBtn) {
    quoteBtn.addEventListener("click", () => {
      const formBox = document.getElementById("catering-form-box");
      if (formBox) {
        formBox.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // WhatsApp Chat Event Buttons on Catering page
  const cateringWaChat = document.getElementById("catering-wa-chat-btn");
  if (cateringWaChat) {
    cateringWaChat.addEventListener("click", () => {
      const text = encodeURIComponent("Hello! I want to discuss catering packages with Genesis.");
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }
  const bottomWaChat = document.getElementById("catering-bottom-wa-btn");
  if (bottomWaChat) {
    bottomWaChat.addEventListener("click", () => {
      const text = encodeURIComponent("Hello! I want to book a catering date with Genesis GRA.");
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }

  // Form Submit Action
  const form = document.getElementById("catering-form");
  const successBox = document.getElementById("catering-success-box");

  if (form && successBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Read form data
      const name = document.getElementById("cat-form-name").value;
      const phone = document.getElementById("cat-form-phone").value;
      const email = document.getElementById("cat-form-email").value;
      const type = document.getElementById("cat-form-type").value;
      const date = document.getElementById("cat-form-date").value;
      const guests = document.getElementById("cat-form-guests").value;
      const packageInterest = document.getElementById("cat-form-package").value;
      const location = document.getElementById("cat-form-location").value;
      const requests = document.getElementById("cat-form-requests").value;

      // WhatsApp formatted brief
      const header = `*GENESIS CATERING INQUIRY BRIEF*\n----------------------------------------\n`;
      const body = `• *Full Name:* ${name}\n` +
                   `• *Phone Number:* ${phone}\n` +
                   `• *Email:* ${email || "Not specified"}\n` +
                   `• *Event Type:* ${type}\n` +
                   `• *Event Date:* ${date || "Not specified"}\n` +
                   `• *Guests Size:* ${guests || "Not specified"}\n` +
                   `• *Package Selection:* ${packageInterest}\n` +
                   `• *Event Location:* ${location || "Not specified"}\n` +
                   `• *Special Briefing:* ${requests || "None"}\n`;
      const footer = `\n----------------------------------------\n_Thank you for planning with Genesis Restauruant GRA!_`;

      const text = encodeURIComponent(header + body + footer);
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");

      // Toggle views
      form.classList.add("hidden");
      successBox.classList.remove("hidden");
    });

    const resetBtn = document.getElementById("reset-cat-form-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.classList.remove("hidden");
        successBox.classList.add("hidden");
        form.reset();
      });
    }
  }
};

// ==========================================
// RESERVATION PAGE QUICK BADGES & SUBMIT
// ==========================================
const renderReservationQuickSelectors = () => {
  const timeGrid = document.getElementById("res-time-selectors-grid");
  const occasionContainer = document.getElementById("res-occasion-selectors-container");

  if (!timeGrid || !occasionContainer) return;

  const times = ["12:00 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "6:00 PM", "7:00 PM", "8:30 PM"];
  const occasions = ["Birthday", "Anniversary", "Business Dinner", "Date Night", "Family Gathering", "Just Dining"];

  // 1. Time selector grid
  timeGrid.innerHTML = times.map((t) => {
    const isSel = selectedReservationTime === t;
    const styleClass = isSel 
      ? "bg-[#e35d21] text-white" 
      : "bg-[#faf6f2] text-amber-950 border border-[#e35d21]/10 hover:bg-orange-50";

    return `
      <button
        type="button"
        class="res-time-badge py-2 rounded text-[10px] sm:text-xs font-mono font-bold transition cursor-pointer ${styleClass}"
        data-time="${t}"
      >
        ${t}
      </button>
    `;
  }).join("");

  // Add click togglers
  document.querySelectorAll(".res-time-badge").forEach((badge) => {
    badge.addEventListener("click", (e) => {
      selectedReservationTime = e.currentTarget.getAttribute("data-time") || "12:00 PM";
      renderReservationQuickSelectors();
    });
  });

  // 2. Occasion badges
  occasionContainer.innerHTML = occasions.map((occ) => {
    const isSel = selectedReservationOccasion === occ;
    const styleClass = isSel 
      ? "bg-[#1c110c] text-white" 
      : "bg-[#faf6f2] text-amber-950 border border-orange-100 hover:bg-orange-50";

    return `
      <button
        type="button"
        class="res-occ-badge px-3 py-1.5 rounded-full text-[10px] font-bold transition cursor-pointer ${styleClass}"
        data-occ="${occ}"
      >
        ${occ}
      </button>
    `;
  }).join("");

  document.querySelectorAll(".res-occ-badge").forEach((badge) => {
    badge.addEventListener("click", (e) => {
      selectedReservationOccasion = e.currentTarget.getAttribute("data-occ") || "Just Dining";
      renderReservationQuickSelectors();
    });
  });
};

const setupReservationForm = () => {
  const form = document.getElementById("reservation-form");
  const successBox = document.getElementById("reservation-success-box");

  if (form && successBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("res-form-name").value;
      const phone = document.getElementById("res-form-phone").value;
      const email = document.getElementById("res-form-email").value;
      const date = document.getElementById("res-form-date").value;
      const guests = document.getElementById("res-form-guests").value;
      const requests = document.getElementById("res-form-requests").value;

      // Preformat WhatsApp table reservation brief
      const header = `*GENESIS GRA TABLE RESERVATION*\n----------------------------------------\n`;
      const body = `• *Full Name:* ${name}\n` +
                   `• *Phone Number:* ${phone}\n` +
                   `• *Email:* ${email || "Not specified"}\n` +
                   `• *Reservation Date:* ${date}\n` +
                   `• *Reservation Time:* ${selectedReservationTime}\n` +
                   `• *Guests Count:* ${guests} Person(s)\n` +
                   `• *Special Occasion:* ${selectedReservationOccasion}\n` +
                   `• *Requests Briefing:* ${requests || "None"}\n`;
      const footer = `\n----------------------------------------\n_Thank you! Table is held for 15 minutes past reservation hour._`;

      const text = encodeURIComponent(header + body + footer);
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");

      // Success Box toggle
      form.classList.add("hidden");
      successBox.classList.remove("hidden");
    });

    const resetBtn = document.getElementById("reset-res-form-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.classList.remove("hidden");
        successBox.classList.add("hidden");
        form.reset();
        selectedReservationTime = "12:00 PM";
        selectedReservationOccasion = "Just Dining";
        renderReservationQuickSelectors();
      });
    }
  }

  // Sidebar items
  const sidebarWaHelp = document.getElementById("res-sidebar-wa-btn");
  if (sidebarWaHelp) {
    sidebarWaHelp.addEventListener("click", () => {
      const text = encodeURIComponent("Hello! I need help reserving a table at Genesis GRA.");
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }

  const sidebarWaReserve = document.getElementById("res-sidebar-wa-reserve-btn");
  if (sidebarWaReserve) {
    sidebarWaReserve.addEventListener("click", () => {
      const text = encodeURIComponent("Hello! I want to book a VIP dinner at Genesis GRA.");
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }
};

// ==========================================
// CONTACT TAB SUBMISSION ACTIONS
// ==========================================
const setupContactForm = () => {
  const form = document.getElementById("contact-form");
  const successBox = document.getElementById("contact-success-box");

  if (form && successBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Clear fields and display success
      form.classList.add("hidden");
      successBox.classList.remove("hidden");
    });

    const resetBtn = document.getElementById("reset-contact-form-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.classList.remove("hidden");
        successBox.classList.add("hidden");
        form.reset();
      });
    }
  }

  const sidebarWaBtn = document.getElementById("contact-sidebar-wa-btn");
  if (sidebarWaBtn) {
    sidebarWaBtn.addEventListener("click", () => {
      const text = encodeURIComponent("Hello! I'm messaging from your website.");
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }

  const sidebarWaOrder = document.getElementById("contact-sidebar-wa-order-btn");
  if (sidebarWaOrder) {
    sidebarWaOrder.addEventListener("click", () => {
      const text = encodeURIComponent("Hello! I want to place a quick food order.");
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }

  const footerWaChat = document.getElementById("footer-wa-chat-btn");
  if (footerWaChat) {
    footerWaChat.addEventListener("click", () => {
      const text = encodeURIComponent(`Hello Genesis Restaurant! I'd like to reach out regarding your menu and services.`);
      window.open(`https://wa.me/2349018598225?text=${text}`, "_blank");
    });
  }
};

// ==========================================
// AI PARTY PLANNER CHAT INTERFACES
// ==========================================
const renderChatHistory = () => {
  const body = document.getElementById("ai-chat-messages-body");
  if (!body) return;

  body.innerHTML = chatMessages.map((msg) => {
    const isUser = msg.sender === "user";
    const alignments = isUser ? "ml-auto items-end" : "mr-auto items-start";
    const bubbleStyle = isUser 
      ? "bg-[#e35d21] text-white rounded-br-none" 
      : "bg-white text-amber-950 rounded-bl-none shadow-sm border border-orange-50";

    const formattedContent = msg.content.split("\n").map(line => `<span class="block mt-1 font-sans">${line}</span>`).join("");

    return `
      <div class="flex flex-col max-w-[85%] space-y-0.5 ${alignments} animate-fade-in">
        <div class="p-3 rounded-xl text-xs leading-relaxed ${bubbleStyle}">
          ${formattedContent}
        </div>
        <span class="text-[8px] text-amber-950/40 font-mono">${msg.timestamp}</span>
      </div>
    `;
  }).join("");

  // Ensure scroll height fits latest addition
  body.scrollTop = body.scrollHeight;
};

const setupChatWidget = () => {
  const toggleBtn = document.getElementById("ai-widget-toggle");
  const modal = document.getElementById("ai-chat-modal");
  const closeBtn = document.getElementById("ai-chat-close");

  if (toggleBtn && modal) {
    toggleBtn.addEventListener("click", () => {
      modal.classList.toggle("hidden");
      renderChatHistory();
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }

  const chatForm = document.getElementById("ai-chat-form");
  const inputElem = document.getElementById("ai-chat-input-text");

  if (chatForm && inputElem) {
    chatForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const userText = inputElem.value.trim();
      if (!userText) return;

      // 1. Append User Message
      const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      chatMessages.push({
        id: "user-" + Date.now(),
        sender: "user",
        content: userText,
        timestamp: timeStr
      });

      inputElem.value = "";
      renderChatHistory();

      // 2. Append Spinner loader
      const messagesBody = document.getElementById("ai-chat-messages-body");
      if (messagesBody) {
        messagesBody.innerHTML += `
          <div id="ai-typing-indicator" class="mr-auto max-w-[85%] flex flex-col items-start gap-1">
            <div class="p-3 rounded-xl bg-white text-xs border border-orange-50 rounded-bl-none shadow-sm text-amber-950 flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 bg-[#e35d21] rounded-full animate-bounce"></span>
              <span class="w-1.5 h-1.5 bg-[#e35d21] rounded-full animate-bounce delay-100"></span>
              <span class="w-1.5 h-1.5 bg-[#e35d21] rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        `;
        messagesBody.scrollTop = messagesBody.scrollHeight;
      }

      // 3. Fire server call
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            messages: chatMessages.map(m => ({ sender: m.sender, content: m.content }))
          })
        });

        const data = await response.json();
        const responseText = data.response || "We were unable to plan that budget right now. Please call us directly!";

        // 4. Remove loader, append AI Response
        const indicator = document.getElementById("ai-typing-indicator");
        if (indicator) indicator.remove();

        chatMessages.push({
          id: "bot-" + Date.now(),
          sender: "bot",
          content: responseText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        });

        renderChatHistory();
      } catch (err) {
        console.error("AI Coordinator Endpoint Call failure:", err);
        const indicator = document.getElementById("ai-typing-indicator");
        if (indicator) indicator.remove();

        chatMessages.push({
          id: "bot-err-" + Date.now(),
          sender: "bot",
          content: "I'm having trouble connecting to our kitchen supervisor system. Please contact us on +234 901 859 8225 for immediate help planning your party menu!",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        });

        renderChatHistory();
      }
    });
  }
};

// ==========================================
// ENTRY POINT / DOM READY BOOTSTRAPPER
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Sync current year in footer
  const footerYear = document.getElementById("footer-year");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear().toString();
  }

  // 1. Setup Navigation Header/Footer/Mobile drawer Links
  setupNavbarListeners();

  // 2. Set default active tab
  switchTab("home");

  // 3. Render home tab specials, featured items and deals
  renderHomeTabDynamicContent();

  // 4. Render initial Menu Categories & Items
  renderCategoryPills();
  renderMenuGrid();
  setupMenuTabSearch();

  // 5. Testimonial slide slider initialization
  renderTestimonials();
  startTestimonialsAutoplay();

  // 6. Catering tabs
  renderFAQs();
  setupCateringFormsAndCTAs();

  // 7. Reservation tab selectors and form submission
  renderReservationQuickSelectors();
  setupReservationForm();

  // 8. Contact form submissions
  setupContactForm();

  // 9. Synchronize Cart State and bind drawers
  updateCartUI();
  setupCartTriggerListeners();

  // 10. AI Chat Float setup
  setupChatWidget();
});
