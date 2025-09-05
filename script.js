
    // Datos de productos mejorados con más información
    const products = [
      {
        id: 1,
        name: "Zapatillas Urbanas Premium",
        description: "Zapatillas cómodas para uso diario con suela antideslizante y diseño moderno. Ideales para caminar largas distancias sin sacrificar estilo.",
        features: ["Material: Cuero sintético", "Suela: Goma antideslizante", "Colores disponibles: Negro, Azul, Gris"],
        price: "65.00",
        oldPrice: "80.00",
        currency: "USD",
        images: [
          "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
        ],
        category: "calzado",
        subcategory: "hombre",
        featured: true,
        stock: 15,
        rating: 4.5
      },
      {
        id: 2,
        name: "Zapatos de Cuero Elegantes",
        description: "Zapatos formales de cuero genuino para ocasiones especiales. Hechos a mano con los mejores materiales para garantizar durabilidad y comodidad.",
        features: ["Material: Cuero 100%", "Estilo: Oxford", "Plantilla acolchada"],
        price: "120.00",
        oldPrice: "150.00",
        currency: "USD",
        images: [
          "https://cdn.pixabay.com/photo/2021/03/08/12/31/oxford-shoes-6078993_1280.jpg",
          "https://www.cardinale.cl/media/catalog/product/cache/06c39d6451bed8bbbe7c74cae48e3970/p/a/paine-3-04-taupea_0_1.jpg"
        ],
        category: "calzado",
        subcategory: "hombre",
        featured: false,
        stock: 8,
        rating: 4.8
      },
      {
        id: 3,
        name: "Crema Hidratante Facial",
        description: "Hidratante intensivo con ácido hialurónico para todo tipo de piel. Proporciona 24 horas de hidratación y reduce visiblemente las líneas de expresión.",
        features: ["Tipo: Hidratante diario", "Piel: Todos los tipos", "Contiene ácido hialurónico"],
        price: "25.00",
        currency: "USD",
        images: [
          "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80"
        ],
        category: "cuidado",
        subcategory: "facial",
        featured: true,
        stock: 20,
        rating: 4.7
      },
      {
        id: 4,
        name: "Gel de Ducha Refrescante",
        description: "Gel de ducha con aroma a menta y eucalipto para una experiencia revitalizante. Fórmula suave que limpia sin resecar la piel.",
        features: ["Aroma: Menta y eucalipto", "Tamaño: 500ml", "Piel: Normal a grasa"],
        price: "15.00",
        oldPrice: "18.00",
        currency: "USD",
        images: [
         "https://www.bunzlspain.com/media/catalog/product/cache/9c6b29a2c776d95861bfe4658566c6a4/P/R/PR11167BI22005_42914_DOVE_Nourishing_Milk_Gel_de_Bano_y_Ducha_SZ4.jpg",
          "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=400&q=80"
        ],
        category: "cuidado",
        subcategory: "corporal",
        featured: true,
        stock: 30,
        rating: 4.3
      },
      {
        id: 5,
        name: "Botines de Moda para Mujer",
        description: "Botines elegantes con tacón bajo para un look sofisticado. Combinan perfectamente con jeans, faldas y vestidos.",
        features: ["Tacón: 3cm", "Material: Piel sintética", "Cierre: Cremallera lateral"],
        price: "85.00",
        currency: "USD",
        images: [
          "https://http2.mlstatic.com/D_NQ_NP_607323-MLM88652562041_072025-O-botines-dama-botas-casuales-mujer.webp",
          "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1465877783223-4eba513e27c6?auto=format&fit=crop&w=400&q=80"
        ],
        category: "calzado",
        subcategory: "mujer",
        featured: false,
        stock: 12,
        rating: 4.6
      },
      {
        id: 6,
        name: "Perfume Unisex Sofisticado",
        description: "Fragancia duradera con notas amaderadas y cítricas. Perfecta para cualquier ocasión, con una fijación de hasta 8 horas.",
        features: ["Tamaño: 100ml", "Tipo: Eau de toilette", "Notas: Cítricas, amaderadas"],
        price: "55.00",
        oldPrice: "70.00",
        currency: "USD",
        images: [
          "https://www.elpalaciodehierro.com/on/demandware.static/-/Sites-palacio-master-catalog/default/dw1322b272/images/42367289/large/42367289_x1.jpg",
          "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=400&q=80",
          "https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/8435415017206_4.jpg?scale=500&qlty=75"
        ],
        category: "cuidado",
        subcategory: "fragancias",
        featured: true,
        stock: 18,
        rating: 4.9
      },
      {
        id: 7,
        name: "Sandalias Comfort",
        description: "Sandalias con plantilla ergonómica para máximo confort. Ideales para el verano con un diseño moderno y versátil.",
        features: ["Material: Cuero y goma", "Plantilla: Acolchada", "Ajuste: Correa regulable"],
        price: "45.00",
        currency: "USD",
        images: [
          "https://www.micheldomit.com/cdn/shop/files/791313_3.jpg?v=1752251388&width=2048",
          "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=400&q=80"
        ],
        category: "calzado",
        subcategory: "mujer",
        featured: false,
        stock: 10,
        rating: 4.4
      },
      {
        id: 8,
        name: "Kit de Cuidado Facial Completo",
        description: "Incluye limpiador, tónico y crema hidratante para rutina diaria. Todos los productos están libres de parabenos y sulfatos.",
        features: ["3 productos en 1", "Para todo tipo de piel", "Hipoalergénico"],
        price: "75.00",
        oldPrice: "90.00",
        currency: "USD",
        images: [
          "https://www.laroche-posay.com.mx/-/media/project/loreal/brand-sites/lrp/america/latam/products/effaclar/effaclar-h/soothing-moisturizer/la-roche-posay-face-care-effaclar-h-soothing-moisturizer-40ml-3337872410208-front.png",
          "https://dikl249ktecee.cloudfront.net/fit-in/700x700/filters:fill(FFFFFF):quality(90):format(webp)/_img_productos/tratamiento-la-roche-posay-facial-effaclar-h-40ml-foto1-1685388537.jpg",
          "https://assets.dosfarma.com/transform/572bb45f-093f-4f03-95b1-daec6698ba78/La-Roche-Posay-Effaclar-Mat-Crema-Matificante-40-ml"
        ],
        category: "cuidado",
        subcategory: "facial",
        featured: true,
        stock: 7,
        rating: 4.8
      }
    ];

    // Variables globales
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let currentCategory = 'all';
    let currentStep = 1;
    let selectedPaymentMethod = null;

    // DOM Elements (se inicializarán en DOMContentLoaded)
    let productsGrid, calzadoGrid, cuidadoGrid, ofertasGrid;
    let cartCount, wishlistCount, cartBody, wishlistBody, cartFooter, cartTotal;
    let cartOverlay, cartSidebar, wishlistOverlay, wishlistSidebar;
    let productModalOverlay, productModal, productModalContent, checkoutModal;

    // Renderizar todos los productos
    function renderAllProducts() {
      productsGrid.innerHTML = '';
      calzadoGrid.innerHTML = '';
      cuidadoGrid.innerHTML = '';
      ofertasGrid.innerHTML = '';
      
      products.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card.cloneNode(true));
        
        if (product.category === 'calzado') {
          calzadoGrid.appendChild(card.cloneNode(true));
        } else if (product.category === 'cuidado') {
          cuidadoGrid.appendChild(card.cloneNode(true));
        }
        
        if (product.oldPrice || product.featured) {
          ofertasGrid.appendChild(card.cloneNode(true));
        }
      });
      
      // Agregar event listeners para abrir modal de producto
      document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
          // Evitar abrir modal si se hace clic en un botón dentro de la tarjeta
          if (!e.target.closest('button')) {
            const productId = parseInt(card.dataset.id);
            openProductModal(productId);
          }
        });
      });
    }

    // Crear tarjeta de producto
    function createProductCard(product) {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('data-category', product.category);
      card.setAttribute('data-id', product.id);
      
      let badge = '';
      if (product.oldPrice) {
        const discount = Math.round((1 - parseFloat(product.price) / parseFloat(product.oldPrice)) * 100);
        badge = `<span class="product-badge">${discount}% OFF</span>`;
      } else if (product.featured) {
        badge = '<span class="product-badge" style="background: var(--color-success);">Destacado</span>';
      }
      
      let oldPrice = '';
      if (product.oldPrice) {
        oldPrice = `<span class="product-old-price">${product.currency} ${product.oldPrice}</span>`;
      }
      
      // Verificar si el producto está en la lista de deseos
      const isInWishlist = wishlist.some(item => item.id === product.id);
      const wishlistBtnClass = isInWishlist ? 'btn-wishlist active' : 'btn-wishlist';
      const wishlistIcon = isInWishlist ? 'fas fa-heart' : 'far fa-heart';
      
      card.innerHTML = `
        ${badge}
        <div class="product-image-container">
          <img src="${product.images[0]}" alt="${product.name}" class="product-image" loading="lazy" />
        </div>
        <div class="product-content">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <p class="product-price">${product.currency} ${product.price} ${oldPrice}</p>
          <div class="product-actions">
            <button class="btn-add" aria-label="Agregar ${product.name} al carrito" onclick="event.stopPropagation(); addToCart(${product.id})">
              <i class="fas fa-cart-plus" aria-hidden="true"></i> Agregar
            </button>
            <button class="${wishlistBtnClass}" aria-label="${isInWishlist ? 'Eliminar de lista de deseos' : 'Añadir a lista de deseos'}" onclick="event.stopPropagation(); toggleWishlistItem(${product.id})">
              <i class="${wishlistIcon}" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      `;
      
      return card;
    }

    // Abrir modal de producto
    function openProductModal(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      // Verificar si el producto está en la lista de deseos
      const isInWishlist = wishlist.some(item => item.id === product.id);
      const wishlistBtnClass = isInWishlist ? 'btn-modal-wishlist active' : 'btn-modal-wishlist';
      const wishlistIcon = isInWishlist ? 'fas fa-heart' : 'far fa-heart';
      
      let oldPrice = '';
      if (product.oldPrice) {
        oldPrice = `<span class="product-modal-old-price">${product.currency} ${product.oldPrice}</span>`;
      }
      
      let featuresList = '';
      if (product.features && product.features.length > 0) {
        featuresList = `
          <h4>Características:</h4>
          <ul class="product-modal-features">
            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
          </ul>
        `;
      }
      
      // Crear miniaturas de imágenes
      let thumbnails = '';
      product.images.forEach((image, index) => {
        thumbnails += `
          <img src="${image}" alt="Miniatura ${index + 1}" class="product-modal-thumbnail ${index === 0 ? 'active' : ''}" 
               onclick="changeProductModalImage('${image}', this)">
        `;
      });
      
      productModalContent.innerHTML = `
        <div class="product-modal-images">
          <img src="${product.images[0]}" alt="${product.name}" class="product-modal-main-image" id="productModalMainImage">
          <div class="product-modal-thumbnails">
            ${thumbnails}
          </div>
        </div>
        <div class="product-modal-details">
          <h3 class="product-modal-title">${product.name}</h3>
          <p class="product-modal-price">${product.currency} ${product.price} ${oldPrice}</p>
          <p class="product-modal-description">${product.description}</p>
          ${featuresList}
          <div class="product-modal-qty">
            <label>Cantidad:</label>
            <button class="product-modal-qty-btn" onclick="changeQuantity(-1)">-</button>
            <input type="number" value="1" min="1" class="product-modal-qty-input" id="productModalQty">
            <button class="product-modal-qty-btn" onclick="changeQuantity(1)">+</button>
          </div>
          <div class="product-modal-actions">
            <button class="btn-modal-add" onclick="addToCartFromModal(${product.id})">
              <i class="fas fa-cart-plus" aria-hidden="true"></i> Añadir al carrito
            </button>
            <button class="${wishlistBtnClass}" onclick="toggleWishlistItem(${product.id}, true)">
              <i class="${wishlistIcon}" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      `;
      
      productModalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    // Cambiar imagen principal en el modal
    function changeProductModalImage(imageSrc, thumbnail) {
      document.getElementById('productModalMainImage').src = imageSrc;
      document.querySelectorAll('.product-modal-thumbnail').forEach(img => {
        img.classList.remove('active');
      });
      thumbnail.classList.add('active');
    }

    // Cambiar cantidad en el modal
    function changeQuantity(change) {
      const qtyInput = document.getElementById('productModalQty');
      let newQty = parseInt(qtyInput.value) + change;
      if (newQty < 1) newQty = 1;
      qtyInput.value = newQty;
    }

    // Cerrar modal de producto
    function closeProductModal() {
      productModalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    // Añadir al carrito desde el modal
    function addToCartFromModal(productId) {
      const qtyInput = document.getElementById('productModalQty');
      const quantity = parseInt(qtyInput.value) || 1;
      
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      const existingItem = cart.find(item => item.id === productId);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({
          ...product,
          quantity: quantity
        });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      showAddedToCart(product.name);
      closeProductModal();
    }

    // Filtrar productos por categoría
    function filterProducts(category) {
      currentCategory = category;
      
      // Actualizar botones de categoría
      document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
          btn.classList.add('active');
        }
      });
      
      // Mostrar la categoría seleccionada
      document.querySelectorAll('.category-block').forEach(block => {
        block.classList.remove('active');
      });
      
      if (category === 'all') {
        document.getElementById('allProducts').classList.add('active');
      } else if (category === 'calzado') {
        document.getElementById('calzadoProducts').classList.add('active');
      } else if (category === 'cuidado') {
        document.getElementById('cuidadoProducts').classList.add('active');
      } else if (category === 'ofertas') {
        document.getElementById('ofertasProducts').classList.add('active');
      }
      
      // Scroll suave a la sección de catálogo
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }

    // Funciones del carrito
    function addToCart(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      const existingItem = cart.find(item => item.id === productId);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          ...product,
          quantity: 1
        });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      showAddedToCart(product.name);
    }

    function removeFromCart(productId) {
      cart = cart.filter(item => item.id !== productId);
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      renderCartItems();
    }

    function updateQuantity(productId, newQuantity) {
      const item = cart.find(item => item.id === productId);
      if (item && newQuantity > 0) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCartItems();
      }
    }

    function updateCartCount() {
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      cartCount.textContent = count;
      cartCount.style.display = count > 0 ? 'flex' : 'none';
    }

    function renderCartItems() {
      // Verificar que los elementos DOM existan
      if (!cartBody || !cartFooter || !cartTotal) {
        console.error('Elementos DOM del carrito no encontrados:', { cartBody, cartFooter, cartTotal });
        return;
      }
      
      if (cart.length === 0) {
        cartBody.innerHTML = `
          <div class="empty-cart">
            <i class="fas fa-shopping-cart" aria-hidden="true" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
            <p>Tu carrito está vacío</p>
          </div>
        `;
        cartFooter.style.display = 'none';
        return;
      }
      
      cartBody.innerHTML = '';
      let total = 0;
      
      cart.forEach(item => {
        const itemTotal = parseFloat(item.price) * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
          <img src="${item.images ? item.images[0] : 'https://via.placeholder.com/80'}" alt="${item.name}" class="cart-item-image" />
          <div class="cart-item-details">
            <h4 class="cart-item-name">${item.name}</h4>
            <p class="cart-item-price">${item.currency || 'USD'} ${item.price}</p>
            <div class="cart-item-actions">
              <input type="number" min="1" value="${item.quantity}" class="cart-item-qty" 
                onchange="updateQuantity(${item.id}, parseInt(this.value))" aria-label="Cantidad de ${item.name}" />
              <button class="remove-item" onclick="event.stopPropagation(); removeFromCart(${item.id})">
                <i class="fas fa-trash" aria-hidden="true"></i> Eliminar
              </button>
            </div>
          </div> 
        `;
        cartBody.appendChild(cartItem);
      });
      
      cartTotal.textContent = `$${total.toFixed(2)}`;
      cartFooter.style.display = 'block';
      
      console.log('Carrito renderizado:', cart.length, 'productos, Total:', `$${total.toFixed(2)}`);
    }

    function toggleCart() {
      // Verificar que los elementos existan
      if (!cartOverlay || !cartSidebar) {
        console.error('Elementos del carrito no encontrados:', { cartOverlay, cartSidebar });
        return;
      }
      
      cartOverlay.classList.toggle('active');
      cartSidebar.classList.toggle('active');
      
      if (cartOverlay.classList.contains('active')) {
        console.log('Abriendo carrito. Contenido actual:', cart);
        renderCartItems();
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    // Funciones de lista de deseos
    function toggleWishlistItem(productId, updateModal = false) {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      const index = wishlist.findIndex(item => item.id === productId);
      
      if (index === -1) {
        // Añadir a la lista de deseos
        wishlist.push(product);
        showAddedToWishlist(product.name);
      } else {
        // Eliminar de la lista de deseos
        wishlist.splice(index, 1);
      }
      
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      updateWishlistCount();
      renderWishlistItems();
      
      // Actualizar botones de lista de deseos
      if (!updateModal) {
        // Actualizar en las tarjetas de productos
        document.querySelectorAll(`.product-card[data-id="${productId}"] .btn-wishlist`).forEach(btn => {
          btn.classList.toggle('active');
          const icon = btn.querySelector('i');
          icon.classList.toggle('far');
          icon.classList.toggle('fas');
          btn.setAttribute('aria-label', btn.classList.contains('active') ? 
            'Eliminar de lista de deseos' : 'Añadir a lista de deseos');
        });
      } else {
        // Actualizar en el modal
        const btn = document.querySelector('.product-modal-actions .btn-modal-wishlist');
        if (btn) {
          btn.classList.toggle('active');
          const icon = btn.querySelector('i');
          icon.classList.toggle('far');
          icon.classList.toggle('fas');
        }
      }
    }

    function updateWishlistCount() {
      const count = wishlist.length;
      wishlistCount.textContent = count;
      wishlistCount.style.display = count > 0 ? 'flex' : 'none';
    }

    function renderWishlistItems() {
      if (wishlist.length === 0) {
        wishlistBody.innerHTML = `
          <div class="empty-cart">
            <i class="fas fa-heart" aria-hidden="true" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
            <p>Tu lista de deseos está vacía</p>
          </div>
        `;
        return;
      }
      
      wishlistBody.innerHTML = '';
      
      wishlist.forEach(item => {
        const wishlistItem = document.createElement('div');
        wishlistItem.className = 'cart-item';
        wishlistItem.innerHTML = `
          <img src="${item.images[0]}" alt="${item.name}" class="cart-item-image" onclick="openProductModal(${item.id})" style="cursor: pointer;" />
          <div class="cart-item-details">
            <h4 class="cart-item-name" style="cursor: pointer;" onclick="openProductModal(${item.id})">${item.name}</h4>
            <p class="cart-item-price">${item.currency} ${item.price}</p>
            <div class="cart-item-actions">
              <button class="btn-add" onclick="event.stopPropagation(); addToCart(${item.id})">
                <i class="fas fa-cart-plus" aria-hidden="true"></i> Agregar
              </button>
              <button class="remove-item" onclick="event.stopPropagation(); toggleWishlistItem(${item.id})">
                <i class="fas fa-trash" aria-hidden="true"></i> Eliminar
              </button>
            </div>
          </div>
        `;
        wishlistBody.appendChild(wishlistItem);
      });
    }

    function toggleWishlist() {
      wishlistOverlay.classList.toggle('active');
      wishlistSidebar.classList.toggle('active');
      
      if (wishlistOverlay.classList.contains('active')) {
        renderWishlistItems();
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
 


    function updateCheckoutSteps() {
      // Actualizar números de paso
      document.querySelectorAll('.step-number').forEach((step, index) => {
        if (index + 1 <= currentStep) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });
      
      // Actualizar nombres de paso
      document.querySelectorAll('.step-name').forEach((step, index) => {
        if (index + 1 <= currentStep) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });
      
      // Mostrar/ocultar formularios
      document.querySelectorAll('.checkout-form').forEach(form => {
        form.classList.remove('active');
      });
      
      if (currentStep === 1) {
        document.getElementById('shippingForm').classList.add('active');
      } else if (currentStep === 2) {
        document.getElementById('paymentForm').classList.add('active');
      } else if (currentStep === 3) {
        document.getElementById('confirmationForm').classList.add('active');
      }
    }

    function nextStep(currentFormId, nextFormId) {
      // Validar formulario actual antes de continuar
      const currentForm = document.getElementById(currentFormId);
      const inputs = currentForm.querySelectorAll('[required]');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = 'var(--color-error)';
          isValid = false;
        } else {
          input.style.borderColor = '';
        }
      });
      
      if (!isValid) {
        alert('Por favor completa todos los campos requeridos.');
        return;
      }
      
      currentStep++;
      updateCheckoutSteps();
    }

    function prevStep(currentFormId, prevFormId) {
      currentStep--;
      updateCheckoutSteps();
    }


    function completeCheckout() {
      console.log('Completando checkout...');
      
      // Recopilar datos del formulario de envío
      const shippingData = {
        fullName: document.getElementById('fullName')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        address: document.getElementById('address')?.value || '',
        city: document.getElementById('city')?.value || '',
        postalCode: document.getElementById('postalCode')?.value || '',
        country: document.getElementById('country')?.value || ''
      };
      
      // Recopilar datos de pago
      const paymentData = {
        method: selectedPaymentMethod || 'cash',
        cardNumber: selectedPaymentMethod === 'card' ? document.getElementById('cardNumber')?.value || '' : '',
        cardName: selectedPaymentMethod === 'card' ? document.getElementById('cardName')?.value || '' : ''
      };
      
      // Calcular totales
      const subtotal = cart.reduce((total, item) => {
        return total + (parseFloat(item.price) * item.quantity);
      }, 0);
      const shipping = 5.99;
      const total = subtotal + shipping;
      
      // Crear el pedido
      const newOrder = {
        id: Date.now(),
        customerName: shippingData.fullName,
        customerEmail: shippingData.email,
        phone: shippingData.phone,
        shippingAddress: `${shippingData.address}, ${shippingData.city}, ${shippingData.postalCode}, ${shippingData.country}`,
        paymentMethod: paymentData.method,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        subtotal: subtotal.toFixed(2),
        shippingCost: shipping.toFixed(2),
        total: total.toFixed(2),
        status: 'pending',
        date: new Date().toISOString(),
        tracking: {
          company: '',
          number: '',
          updatedAt: '',
          updatedBy: ''
        }
      };
      
      // Si hay usuario logueado, agregar su ID
      if (currentUser) {
        newOrder.userId = currentUser.id;
      }
      
      // Guardar el pedido
      orders.push(newOrder);
      localStorage.setItem('orders', JSON.stringify(orders));
      
      console.log('Pedido creado:', newOrder);
      
      // Mostrar notificación de éxito
      showNotification(`¡Pedido #${newOrder.id} creado exitosamente!`, 'success');
      
      // Limpiar carrito
      cart = [];
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      
      // Cerrar modales
      checkoutModal.classList.remove('active');
      if (cartOverlay.classList.contains('active')) {
        toggleCart();
      }
      document.body.style.overflow = '';
      
      // Resetear estado del checkout
      currentStep = 1;
      selectedPaymentMethod = null;
    }

    // Notificaciones
    function showAddedToCart(productName) {
      const notification = document.createElement('div');
      notification.className = 'added-to-cart-notification';
      notification.innerHTML = `
        <i class="fas fa-check-circle" aria-hidden="true"></i>
        ${productName} agregado al carrito
      `;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('show');
      }, 10);
      
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 3000);
    }

    function showAddedToWishlist(productName) {
      const notification = document.createElement('div');
      notification.className = 'added-to-cart-notification';
      notification.style.backgroundColor = 'var(--color-error)';
      notification.innerHTML = `
        <i class="fas fa-heart" aria-hidden="true"></i>
        ${productName} añadido a favoritos
      `;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('show');
      }, 10);
      
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 3000);
    }

    // Manejar el envío del formulario de contacto
    function handleContactSubmit(event) {
      event.preventDefault();
      const form = event.target;
      const responseEl = document.getElementById('contactResponse');
      
      // Validación simple
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      
      if (!name || !email || !message) {
        responseEl.textContent = 'Por favor, completa todos los campos requeridos.';
        responseEl.className = 'error';
        return;
      }
      
      // Simular envío
      setTimeout(() => {
        responseEl.textContent = `Gracias, ${name}. Hemos recibido tu mensaje y te responderemos pronto.`;
        responseEl.className = 'success';
        form.reset();
      }, 1000);
    }

    // Manejar el scroll para resaltar la navegación
    window.addEventListener('scroll', () => {
      const scrollPosition = window.scrollY;
      const navLinks = document.querySelectorAll('.nav-links a');
      
      document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    });

    // Sistema de autenticación y roles
    let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Definir roles y permisos
    const ROLES = {
      ADMIN: 'admin',
      SHIPPING_MANAGER: 'encargado_envio',
      CUSTOMER: 'cliente'
    };
    
    const PERMISSIONS = {
      VIEW_ADMIN_PANEL: 'view_admin_panel',
      MANAGE_USERS: 'manage_users',
      MANAGE_ROLES: 'manage_roles',
      VIEW_ALL_ORDERS: 'view_all_orders',
      MANAGE_SHIPPING: 'manage_shipping',
      VIEW_OWN_ORDERS: 'view_own_orders',
      PLACE_ORDERS: 'place_orders'
    };
    
    // Asignar permisos a roles
    const ROLE_PERMISSIONS = {
      [ROLES.ADMIN]: [
        PERMISSIONS.VIEW_ADMIN_PANEL,
        PERMISSIONS.MANAGE_USERS,
        PERMISSIONS.MANAGE_ROLES,
        PERMISSIONS.VIEW_ALL_ORDERS,
        PERMISSIONS.MANAGE_SHIPPING,
        PERMISSIONS.VIEW_OWN_ORDERS,
        PERMISSIONS.PLACE_ORDERS
      ],
      [ROLES.SHIPPING_MANAGER]: [
        PERMISSIONS.VIEW_ADMIN_PANEL,
        PERMISSIONS.VIEW_ALL_ORDERS,
        PERMISSIONS.MANAGE_SHIPPING,
        PERMISSIONS.VIEW_OWN_ORDERS,
        PERMISSIONS.PLACE_ORDERS
      ],
      [ROLES.CUSTOMER]: [
        PERMISSIONS.VIEW_OWN_ORDERS,
        PERMISSIONS.PLACE_ORDERS
      ]
    };
    
    // Inicializar un usuario administrador si no existe
    async function initializeAdmin() {
      // Verificar si ya existe un admin
      const adminExists = users.some(user => user.role === ROLES.ADMIN);
      
      if (!adminExists) {
        // Crear admin por defecto sin cifrado para depuración
        const adminUser = {
          id: 1,
          name: 'Administrador',
          email: 'admin@modashop.com',
          password: 'admin123', // Sin cifrar para depuración
          role: ROLES.ADMIN,
          customerNumber: 'ADM001',
          createdAt: new Date().toISOString()
        };
        
        users.push(adminUser);
        localStorage.setItem('users', JSON.stringify(users));
        console.log('Admin creado (sin cifrar). Email: admin@modashop.com, Contraseña: admin123');
        console.log('Usuario admin:', adminUser);
      }
      
      // Verificar si ya existe un encargado de envío
      const shippingManagerExists = users.some(user => user.role === ROLES.SHIPPING_MANAGER);
      
      if (!shippingManagerExists) {
        // Crear encargado de envío por defecto
        const shippingUser = {
          id: 2,
          name: 'Encargado de Envíos',
          email: 'envios@modashop.com',
          password: 'envios123', // Sin cifrar para depuración
          role: ROLES.SHIPPING_MANAGER,
          customerNumber: 'ENV001',
          createdAt: new Date().toISOString()
        };
        
        users.push(shippingUser);
        localStorage.setItem('users', JSON.stringify(users));
        console.log('Encargado de envíos creado. Email: envios@modashop.com, Contraseña: envios123');
      }
    }
    
    // Funciones del Panel Administrativo
    function openAdminPanel() {
      // Verificar permisos
      const user = users.find(u => u.id === currentUser.id);
      if (!hasPermission(user, PERMISSIONS.VIEW_ADMIN_PANEL)) {
        showNotification('No tienes permisos para acceder al panel administrativo', 'error');
        return;
      }
      
      document.getElementById('adminPanel').classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Cargar datos del dashboard
      loadDashboardData();
      loadUsersTable();
      loadOrdersTable();
      loadShippingTable();
    }
    
    function closeAdminPanel() {
      document.getElementById('adminPanel').classList.remove('active');
      document.body.style.overflow = '';
    }
    
    function switchAdminSection(section) {
      // Actualizar navegación
      document.querySelectorAll('.admin-nav-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      event.target.classList.add('active');
      
      // Mostrar sección correspondiente
      document.querySelectorAll('.admin-section').forEach(sec => {
        sec.classList.remove('active');
      });
      document.getElementById(section + 'Section').classList.add('active');
    }
    
    function loadDashboardData() {
      // Actualizar estadísticas
      document.getElementById('totalUsers').textContent = users.length;
      document.getElementById('totalOrders').textContent = orders.length;
      
      const pendingOrdersCount = orders.filter(order => order.status === 'pending').length;
      document.getElementById('pendingOrders').textContent = pendingOrdersCount;
      
      const totalRevenue = orders.reduce((total, order) => {
        return total + parseFloat(order.total || 0);
      }, 0);
      document.getElementById('totalRevenue').textContent = `$${totalRevenue.toFixed(2)}`;
    }
    
    function loadUsersTable() {
      const tbody = document.getElementById('usersTableBody');
      tbody.innerHTML = '';
      
      users.forEach(user => {
        const row = document.createElement('tr');
        const createdDate = new Date(user.createdAt).toLocaleDateString();
        
        row.innerHTML = `
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td><span class="role-badge ${user.role}">${getRoleDisplayName(user.role)}</span></td>
          <td>${createdDate}</td>
          <td>
            <div class="admin-actions">
              <button class="btn-admin edit" onclick="editUser(${user.id})">Editar</button>
              <button class="btn-admin delete" onclick="deleteUser(${user.id})" ${user.role === ROLES.ADMIN ? 'disabled' : ''}>Eliminar</button>
            </div>
          </td>
        `;
        tbody.appendChild(row);
      });
    }
    
    function loadOrdersTable() {
      const tbody = document.getElementById('ordersTableBody');
      tbody.innerHTML = '';
      
      if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--color-text-muted);">No hay pedidos registrados</td></tr>';
        return;
      }
      
      orders.forEach(order => {
        const row = document.createElement('tr');
        const orderDate = new Date(order.date).toLocaleDateString();
        const trackingInfo = order.tracking && order.tracking.number ? 
          `${order.tracking.company}: ${order.tracking.number}` : 'Sin asignar';
        
        row.innerHTML = `
          <td>#${order.id}</td>
          <td>${order.customerName}</td>
          <td>${order.customerEmail}</td>
          <td>${orderDate}</td>
          <td>$${parseFloat(order.total).toFixed(2)}</td>
          <td><span class="status-badge ${order.status}">${getStatusDisplayName(order.status)}</span></td>
          <td>
            <div class="admin-actions">
              <button class="btn-admin view" onclick="viewOrderDetails(${order.id})">Ver</button>
              <button class="btn-admin edit" onclick="openTrackingModal(${order.id})">Tracking</button>
            </div>
          </td>
        `;
        tbody.appendChild(row);
      });
    }
    
    function loadShippingTable() {
      const tbody = document.getElementById('shippingTableBody');
      tbody.innerHTML = '';
      
      const shippingOrders = orders.filter(order => order.status === 'shipped' || order.status === 'pending');
      
      if (shippingOrders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--color-text-muted);">No hay envíos pendientes</td></tr>';
        return;
      }
      
      shippingOrders.forEach(order => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
          <td>#${order.id}</td>
          <td>${order.customerName}</td>
          <td>${order.shippingAddress}</td>
          <td><span class="status-badge ${order.status}">${getStatusDisplayName(order.status)}</span></td>
          <td>
            <div class="admin-actions">
              <button class="btn-admin ship" onclick="updateOrderStatus(${order.id}, 'delivered')" ${order.status === 'delivered' ? 'disabled' : ''}>Marcar Entregado</button>
            </div>
          </td>
        `;
        tbody.appendChild(row);
      });
    }
    
    // Crear nuevo usuario desde el panel admin
    async function createUser(event) {
      event.preventDefault();
      
      const form = event.target;
      const name = form.newUserName.value.trim();
      const email = form.newUserEmail.value.trim();
      const password = form.newUserPassword.value;
      const role = form.newUserRole.value;
      
      // Validaciones
      if (!name || !email || !password || !role) {
        showNotification('Todos los campos son obligatorios', 'error');
        return;
      }
      
      if (users.find(user => user.email === email)) {
        showNotification('Este correo ya está registrado', 'error');
        return;
      }
      
      try {
        // Generar salt y cifrar contraseña
        const salt = generateSalt();
        const hashedPassword = await hashPassword(password, salt);
        
        // Crear nuevo usuario
        const newUser = {
          id: Date.now(),
          name: name,
          email: email,
          password: hashedPassword,
          salt: salt,
          role: role,
          customerNumber: generateCustomerNumber(),
          createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        showNotification('Usuario creado exitosamente', 'success');
        form.reset();
        loadUsersTable();
        loadDashboardData();
        
      } catch (error) {
        showNotification('Error al crear el usuario', 'error');
      }
    }
    
    // Editar usuario
    function editUser(userId) {
      const user = users.find(u => u.id === userId);
      if (!user) return;
      
      document.getElementById('editUserId').value = user.id;
      document.getElementById('editUserName').value = user.name;
      document.getElementById('editUserEmail').value = user.email;
      document.getElementById('editUserRole').value = user.role;
      
      document.getElementById('editUserModal').classList.add('active');
    }
    
    function closeEditUserModal() {
      document.getElementById('editUserModal').classList.remove('active');
    }
    
    async function updateUser(event) {
      event.preventDefault();
      
      const form = event.target;
      const userId = parseInt(form.editUserId.value);
      const name = form.editUserName.value.trim();
      const email = form.editUserEmail.value.trim();
      const role = form.editUserRole.value;
      
      // Validaciones
      if (!name || !email || !role) {
        showNotification('Todos los campos son obligatorios', 'error');
        return;
      }
      
      // Verificar si el email ya existe (excepto para el usuario actual)
      if (users.find(user => user.email === email && user.id !== userId)) {
        showNotification('Este correo ya está registrado', 'error');
        return;
      }
      
      // Actualizar usuario
      const userIndex = users.findIndex(u => u.id === userId);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], name, email, role };
        localStorage.setItem('users', JSON.stringify(users));
        
        showNotification('Usuario actualizado exitosamente', 'success');
        closeEditUserModal();
        loadUsersTable();
      }
    }
    
    // Eliminar usuario
    function deleteUser(userId) {
      const user = users.find(u => u.id === userId);
      if (!user) return;
      
      if (user.role === ROLES.ADMIN) {
        showNotification('No se puede eliminar un administrador', 'error');
        return;
      }
      
      if (confirm(`¿Estás seguro de que quieres eliminar al usuario ${user.name}?`)) {
        users = users.filter(u => u.id !== userId);
        localStorage.setItem('users', JSON.stringify(users));
        
        showNotification('Usuario eliminado exitosamente', 'success');
        loadUsersTable();
        loadDashboardData();
      }
    }
    
    // Ver detalles del pedido
    function viewOrderDetails(orderId) {
      const order = orders.find(o => o.id === orderId);
      if (!order) return;
      
      const content = document.getElementById('orderDetailsContent');
      
      content.innerHTML = `
        <div class="order-details">
          <h4>Pedido #${order.id}</h4>
          <p><strong>Cliente:</strong> ${order.customerName}</p>
          <p><strong>Email:</strong> ${order.customerEmail}</p>
          <p><strong>Teléfono:</strong> ${order.phone}</p>
          <p><strong>Dirección:</strong> ${order.shippingAddress}</p>
          <p><strong>Fecha:</strong> ${new Date(order.date).toLocaleDateString()}</p>
          <p><strong>Estado:</strong> <span class="status-badge ${order.status}">${getStatusDisplayName(order.status)}</span></p>
          <p><strong>Total:</strong> $${parseFloat(order.total).toFixed(2)}</p>
          
          <h5>Productos:</h5>
          <div class="order-items">
            ${order.items.map(item => `
              <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
      document.getElementById('orderDetailsModal').classList.add('active');
    }
    
    function closeOrderDetailsModal() {
      document.getElementById('orderDetailsModal').classList.remove('active');
    }
    
    // Modal de gestión de tracking
    function openTrackingModal(orderId) {
      const order = orders.find(o => o.id === orderId);
      if (!order) return;
      
      // Verificar permisos (solo admin y encargados de envío pueden gestionar tracking)
      const user = users.find(u => u.id === currentUser.id);
      if (!hasPermission(user, PERMISSIONS.MANAGE_SHIPPING)) {
        showNotification('No tienes permisos para gestionar información de envío', 'error');
        return;
      }
      
      // Llenar el modal con la información actual
      document.getElementById('trackingOrderId').value = order.id;
      document.getElementById('trackingCustomerName').textContent = order.customerName;
      document.getElementById('trackingOrderDate').textContent = new Date(order.date).toLocaleDateString();
      document.getElementById('trackingOrderTotal').textContent = `$${order.total}`;
      
      // Llenar campos actuales de tracking si existen
      document.getElementById('trackingCompany').value = order.tracking?.company || '';
      document.getElementById('trackingNumber').value = order.tracking?.number || '';
      document.getElementById('orderStatus').value = order.status;
      
      // Mostrar información de última actualización
      const lastUpdate = document.getElementById('trackingLastUpdate');
      if (order.tracking?.updatedAt) {
        const updateDate = new Date(order.tracking.updatedAt).toLocaleString();
        lastUpdate.textContent = `Última actualización: ${updateDate} por ${order.tracking.updatedBy || 'Sistema'}`;
        lastUpdate.style.display = 'block';
      } else {
        lastUpdate.style.display = 'none';
      }
      
      // Mostrar el modal
      document.getElementById('trackingModal').classList.add('active');
    }
    
    function closeTrackingModal() {
      document.getElementById('trackingModal').classList.remove('active');
    }
    
    function saveTracking(event) {
      event.preventDefault();
      
      const form = event.target;
      const orderId = parseInt(form.trackingOrderId.value);
      const company = form.trackingCompany.value.trim();
      const trackingNumber = form.trackingNumber.value.trim();
      const status = form.orderStatus.value;
      
      // Validaciones
      if (!company || !trackingNumber) {
        showNotification('Todos los campos son obligatorios', 'error');
        return;
      }
      
      // Encontrar y actualizar el pedido
      const orderIndex = orders.findIndex(o => o.id === orderId);
      if (orderIndex === -1) {
        showNotification('Pedido no encontrado', 'error');
        return;
      }
      
      // Actualizar el pedido con la información de tracking
      orders[orderIndex].status = status;
      orders[orderIndex].tracking = {
        company: company,
        number: trackingNumber,
        updatedAt: new Date().toISOString(),
        updatedBy: currentUser ? currentUser.name : 'Sistema'
      };
      
      // Guardar en localStorage
      localStorage.setItem('orders', JSON.stringify(orders));
      
      // Mostrar notificación de éxito
      showNotification(`Tracking actualizado para pedido #${orderId}`, 'success');
      
      // Cerrar modal y actualizar tablas
      closeTrackingModal();
      loadOrdersTable();
      loadShippingTable();
      loadDashboardData();
    }
    
    // Actualizar estado del pedido
    function updateOrderStatus(orderId, newStatus) {
      const orderIndex = orders.findIndex(o => o.id === orderId);
      if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        
        // Si se marca como enviado, actualizar timestamp de tracking
        if (newStatus === 'shipped' && orders[orderIndex].tracking) {
          orders[orderIndex].tracking.updatedAt = new Date().toISOString();
          orders[orderIndex].tracking.updatedBy = currentUser ? currentUser.name : 'Sistema';
        }
        
        localStorage.setItem('orders', JSON.stringify(orders));
        
        showNotification(`Pedido #${orderId} actualizado a ${getStatusDisplayName(newStatus)}`, 'success');
        loadOrdersTable();
        loadShippingTable();
        loadDashboardData();
      }
    }
    
    // Funciones auxiliares
    function getRoleDisplayName(role) {
      switch (role) {
        case ROLES.ADMIN: return 'Administrador';
        case ROLES.SHIPPING_MANAGER: return 'Encargado de Envío';
        case ROLES.CUSTOMER: return 'Cliente';
        default: return 'Cliente';
      }
    }
    
    function getStatusDisplayName(status) {
      switch (status) {
        case 'pending': return 'Pendiente';
        case 'shipped': return 'Enviado';
        case 'delivered': return 'Entregado';
        default: return 'Pendiente';
      }
    }
    
    function generateCustomerNumber() {
      const timestamp = Date.now().toString();
      return 'CUST' + timestamp.slice(-6);
    }
    
    async function createDefaultAdmin() {
      const salt = generateSalt();
      const hashedPassword = await hashPassword('admin123', salt);
      
      const adminUser = {
        id: Date.now(),
        name: 'Administrador',
        email: 'admin@modashop.com',
        password: hashedPassword,
        salt: salt,
        role: ROLES.ADMIN,
        customerNumber: 'ADM001',
        createdAt: new Date().toISOString()
      };
      
      users.push(adminUser);
      localStorage.setItem('users', JSON.stringify(users));
      console.log('Administrador por defecto creado');
    }
    
    // Verificar si un usuario tiene un permiso específico
    function hasPermission(user, permission) {
      if (!user || !user.role) return false;
      
      const rolePermissions = ROLE_PERMISSIONS[user.role] || [];
      return rolePermissions.includes(permission);
    }

    // Función para depurar - mostrar usuarios en consola
    function debugShowUsers() {
      console.log('Usuarios en localStorage:', users);
      console.log('Total de usuarios:', users.length);
      const admin = users.find(u => u.role === ROLES.ADMIN);
      if (admin) {
        console.log('Admin encontrado:', admin);
      } else {
        console.log('No se encontró admin');
      }
    }
    
    // Función para limpiar datos y reinicializar (solo para depuración)
    function resetAndInitialize() {
      localStorage.removeItem('users');
      localStorage.removeItem('currentUser');
      localStorage.removeItem('cart');
      localStorage.removeItem('wishlist');
      localStorage.removeItem('orders');
      users = [];
      currentUser = null;
      cart = [];
      wishlist = [];
      orders = [];
      console.log('Datos limpiados. Recarga la página.');
    }

    // Función para depurar el carrito
    function debugCart() {
      console.log('=== DEBUG CARRITO ===');
      console.log('Cart array:', cart);
      console.log('Cart length:', cart.length);
      console.log('Cart en localStorage:', localStorage.getItem('cart'));
      console.log('Elementos DOM del carrito:');
      console.log('  cartBody:', cartBody);
      console.log('  cartFooter:', cartFooter);
      console.log('  cartTotal:', cartTotal);
      console.log('  cartOverlay:', cartOverlay);
      console.log('  cartSidebar:', cartSidebar);
      console.log('====================');
    }

    // Verificar si hay usuario logueado al cargar la página
    document.addEventListener('DOMContentLoaded', async () => {
      // Inicializar elementos DOM
      productsGrid = document.getElementById('productsGrid');
      calzadoGrid = document.getElementById('calzadoGrid');
      cuidadoGrid = document.getElementById('cuidadoGrid');
      ofertasGrid = document.getElementById('ofertasGrid');
      cartCount = document.getElementById('cartCount');
      wishlistCount = document.getElementById('wishlistCount');
      cartBody = document.getElementById('cartBody');
      wishlistBody = document.getElementById('wishlistBody');
      cartFooter = document.getElementById('cartFooter');
      cartTotal = document.getElementById('cartTotal');
      cartOverlay = document.getElementById('cartOverlay');
      cartSidebar = document.getElementById('cartSidebar');
      wishlistOverlay = document.getElementById('wishlistOverlay');
      wishlistSidebar = document.getElementById('wishlistSidebar');
      productModalOverlay = document.getElementById('productModalOverlay');
      productModal = document.getElementById('productModal');
      productModalContent = document.getElementById('productModalContent');
      checkoutModal = document.getElementById('checkoutModal');
      
      // Verificar que los elementos DOM existen
      if (!productsGrid) {
        console.error('No se encontró el elemento productsGrid');
        return;
      }
      
      // Verificar elementos del carrito
      console.log('Verificando elementos DOM del carrito:');
      console.log('cartBody:', cartBody);
      console.log('cartOverlay:', cartOverlay);
      console.log('cartSidebar:', cartSidebar);
      
      // Inicializar admin por defecto si no hay usuarios
      await initializeAdmin();
      
      // Cargar productos y actualizar contadores
      renderAllProducts();
      updateCartCount();
      updateWishlistCount();
      
      // Renderizar carrito inicial para asegurar que funcione
      renderCartItems();
      
      // Mostrar información de depuración
      debugShowUsers();
      debugCart();
      
      if (currentUser) {
        showUserInfo(currentUser);
      }
      
      // Agregar función global para depuración
      window.debugCart = debugCart;
      
      console.log('✅ Página cargada correctamente. Puedes usar debugCart() en la consola para verificar el estado del carrito.');
    });

    // Funciones de cifrado
    async function hashPassword(password, salt) {
      const encoder = new TextEncoder();
      const data = encoder.encode(password + salt);
      const hash = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
    }

    function generateSalt() {
      const array = new Uint8Array(16);
      crypto.getRandomValues(array);
      return Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
    }

    // Funciones de validación de contraseña
    function checkPasswordStrength(password) {
      const strengthElement = document.getElementById('passwordStrength');
      
      if (password.length < 6) {
        strengthElement.textContent = 'Muy débil - Al menos 6 caracteres';
        strengthElement.className = 'password-strength weak';
        strengthElement.style.display = 'block';
        return 'weak';
      } else if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        strengthElement.textContent = 'Media - Agrega mayúsculas y números';
        strengthElement.className = 'password-strength medium';
        strengthElement.style.display = 'block';
        return 'medium';
      } else {
        strengthElement.textContent = 'Fuerte - ¡Contraseña segura!';
        strengthElement.className = 'password-strength strong';
        strengthElement.style.display = 'block';
        return 'strong';
      }
    }

    // Funciones para mostrar/ocultar modales
    function showLogin() {
      const loginModal = document.getElementById('loginModal');
      loginModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Limpiar mensajes previos
      const loginMessage = document.getElementById('loginMessage');
      loginMessage.style.display = 'none';
      loginMessage.className = 'auth-message';
      
      // Limpiar formulario
      document.getElementById('loginForm').reset();
    }

    function closeLoginModal() {
      const loginModal = document.getElementById('loginModal');
      loginModal.classList.remove('active');
      document.body.style.overflow = '';
    }

    function showRegister() {
      const registerModal = document.getElementById('registerModal');
      registerModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Limpiar mensajes previos
      const registerMessage = document.getElementById('registerMessage');
      registerMessage.style.display = 'none';
      registerMessage.className = 'auth-message';
      
      // Limpiar formulario
      document.getElementById('registerForm').reset();
      const passwordStrength = document.getElementById('passwordStrength');
      passwordStrength.style.display = 'none';
    }

    function closeRegisterModal() {
      const registerModal = document.getElementById('registerModal');
      registerModal.classList.remove('active');
      document.body.style.overflow = '';
    }

    function switchToRegister() {
      closeLoginModal();
      showRegister();
    }

    function switchToLogin() {
      closeRegisterModal();
      showLogin();
    }

    // Función para mostrar información del usuario logueado
    function showUserInfo(user) {
      const userInfo = document.getElementById('userInfo');
      const userName = document.getElementById('userName');
      const authButtons = document.getElementById('authButtons');
      const adminPanelBtn = document.getElementById('adminPanelBtn');
      
      userName.textContent = user.name;
      userInfo.style.display = 'flex';
      authButtons.style.display = 'none';
      
      // Mostrar botón de admin solo si el usuario tiene permisos
      const fullUser = users.find(u => u.id === user.id);
      if (fullUser && hasPermission(fullUser, PERMISSIONS.VIEW_ADMIN_PANEL)) {
        adminPanelBtn.style.display = 'inline-block';
      } else {
        adminPanelBtn.style.display = 'none';
      }
    }

    // Función para ocultar información del usuario
    function hideUserInfo() {
      const userInfo = document.getElementById('userInfo');
      const authButtons = document.getElementById('authButtons');
      const adminPanelBtn = document.getElementById('adminPanelBtn');
      
      userInfo.style.display = 'none';
      authButtons.style.display = 'flex';
      adminPanelBtn.style.display = 'none';
    }

    // Manejar registro
    async function handleRegister(event) {
      event.preventDefault();
      
      const form = event.target;
      const messageElement = document.getElementById('registerMessage');
      const submitBtn = document.getElementById('registerSubmitBtn');
      
      const name = form.registerName.value.trim();
      const email = form.registerEmail.value.trim();
      const password = form.registerPassword.value;
      const confirmPassword = form.confirmPassword.value;
      
      // Validaciones
      if (!name || !email || !password || !confirmPassword) {
        showAuthMessage('registerMessage', 'Todos los campos son obligatorios', 'error');
        return;
      }
      
      if (password !== confirmPassword) {
        showAuthMessage('registerMessage', 'Las contraseñas no coinciden', 'error');
        return;
      }
      
      if (password.length < 6) {
        showAuthMessage('registerMessage', 'La contraseña debe tener al menos 6 caracteres', 'error');
        return;
      }
      
      // Verificar si el email ya existe
      if (users.find(user => user.email === email)) {
        showAuthMessage('registerMessage', 'Este correo ya está registrado', 'error');
        return;
      }
      
      // Deshabilitar botón y mostrar cargando
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creando cuenta...';
      
      try {
        // Generar salt y cifrar contraseña
        const salt = generateSalt();
        const hashedPassword = await hashPassword(password, salt);
        
        // Crear nuevo usuario
        const newUser = {
          id: Date.now(),
          name: name,
          email: email,
          password: hashedPassword,
          salt: salt,
          role: ROLES.CUSTOMER, // Por defecto, los nuevos usuarios son clientes
          customerNumber: generateCustomerNumber(),
          createdAt: new Date().toISOString()
        };
        
        // Guardar usuario
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Mostrar mensaje de éxito
        showAuthMessage('registerMessage', 'Cuenta creada exitosamente. ¡Bienvenido!', 'success');
        
        // Loguear automáticamente
        currentUser = { id: newUser.id, name: newUser.name, email: newUser.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Cerrar modal y mostrar usuario logueado
        setTimeout(() => {
          closeRegisterModal();
          showUserInfo(currentUser);
        }, 1500);
        
      } catch (error) {
        showAuthMessage('registerMessage', 'Error al crear la cuenta. Intenta de nuevo.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Crear Cuenta';
      }
    }

    // Manejar login
    async function handleLogin(event) {
      event.preventDefault();
      
      const form = event.target;
      const messageElement = document.getElementById('loginMessage');
      const submitBtn = document.getElementById('loginSubmitBtn');
      
      const email = form.loginEmail.value.trim();
      const password = form.loginPassword.value;
      
      console.log('Intentando login con:', { email, password });
      console.log('Usuarios disponibles:', users);
      
      // Validaciones básicas
      if (!email || !password) {
        showAuthMessage('loginMessage', 'Todos los campos son obligatorios', 'error');
        return;
      }
      
      // Deshabilitar botón y mostrar cargando
      submitBtn.disabled = true;
      submitBtn.textContent = 'Iniciando sesión...';
      
      try {
        // Buscar usuario
        const user = users.find(u => u.email === email);
        console.log('Usuario encontrado:', user);
        
        if (!user) {
          showAuthMessage('loginMessage', 'Usuario no encontrado', 'error');
          console.log('No se encontró usuario con email:', email);
          return;
        }
        
        // Verificar contraseña
        let passwordMatch = false;
        
        // Para el admin sin cifrar (depuración)
        if (user.email === 'admin@modashop.com' && user.password === 'admin123') {
          passwordMatch = (password === 'admin123');
          console.log('Verificando admin sin cifrar:', passwordMatch);
        } else if (user.salt) {
          // Para usuarios con contraseña cifrada
          const hashedInputPassword = await hashPassword(password, user.salt);
          passwordMatch = (hashedInputPassword === user.password);
          console.log('Verificando con hash:', passwordMatch);
        } else {
          // Fallback para contraseñas sin cifrar
          passwordMatch = (password === user.password);
          console.log('Verificando sin cifrar:', passwordMatch);
        }
        
        if (!passwordMatch) {
          showAuthMessage('loginMessage', 'Contraseña incorrecta', 'error');
          console.log('Contraseña no coincide. Esperado:', user.password, 'Recibido:', password);
          return;
        }
        
        // Login exitoso
        currentUser = { id: user.id, name: user.name, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        console.log('Login exitoso para:', currentUser);
        showAuthMessage('loginMessage', '¡Bienvenido de vuelta!', 'success');
        
        // Cerrar modal y mostrar usuario logueado
        setTimeout(() => {
          closeLoginModal();
          showUserInfo(currentUser);
        }, 1500);
        
      } catch (error) {
        console.error('Error en login:', error);
        showAuthMessage('loginMessage', 'Error al iniciar sesión. Intenta de nuevo.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Iniciar Sesión';
      }
    }

    // Función para cerrar sesión
    function logout() {
      currentUser = null;
      localStorage.removeItem('currentUser');
      hideUserInfo();
      
      // Mostrar notificación
      showNotification('Sesión cerrada correctamente', 'success');
    }

    // Función para mostrar mensajes en los modales de autenticación
    function showAuthMessage(elementId, message, type) {
      const messageElement = document.getElementById(elementId);
      messageElement.textContent = message;
      messageElement.className = `auth-message ${type}`;
      messageElement.style.display = 'block';
      
      // Ocultar mensaje después de 5 segundos si es de éxito
      if (type === 'success') {
        setTimeout(() => {
          messageElement.style.display = 'none';
        }, 5000);
      }
    }

    // Función para mostrar notificaciones generales
    function showNotification(message, type = 'info') {
      const notification = document.createElement('div');
      notification.className = 'added-to-cart-notification';
      
      if (type === 'error') {
        notification.style.backgroundColor = 'var(--color-error)';
      } else if (type === 'success') {
        notification.style.backgroundColor = 'var(--color-success)';
      } else {
        notification.style.backgroundColor = 'var(--color-accent)';
      }
      
      notification.innerHTML = `
        <i class="fas fa-info-circle" aria-hidden="true"></i>
        ${message}
      `;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('show');
      }, 10);
      
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
          if (document.body.contains(notification)) {
            document.body.removeChild(notification);
          }
        }, 300);
      }, 3000);
    }

    // Verificar autenticación antes de acciones críticas
    function requireAuth() {
      if (!currentUser) {
        showNotification('Debes iniciar sesión para realizar esta acción', 'error');
        showLogin();
        return false;
      }
      return true;
    }

    // Función de checkout que permite compras sin autenticación
    function startCheckout() {
      if (cart.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de proceder al pago.');
        return;
      }
      
      console.log('Iniciando checkout. Carrito:', cart);
      
      // Resetear estado del checkout
      currentStep = 1;
      selectedPaymentMethod = null;
      
      // Limpiar formularios
      const shippingForm = document.getElementById('shippingForm');
      const paymentForm = document.getElementById('paymentForm');
      
      if (shippingForm) {
        // Limpiar errores visuales
        shippingForm.querySelectorAll('input').forEach(input => {
          input.classList.remove('error');
        });
        shippingForm.querySelectorAll('.error-message').forEach(error => {
          error.style.display = 'none';
        });
      }
      
      if (paymentForm) {
        // Resetear método de pago seleccionado
        paymentForm.querySelectorAll('.payment-method').forEach(method => {
          method.classList.remove('selected');
        });
        // Ocultar formulario de tarjeta por defecto
        const cardForm = document.getElementById('creditCardForm');
        if (cardForm) cardForm.style.display = 'none';
      }
      
      // Auto-rellenar información del usuario si está logueado
      if (currentUser) {
        const emailField = document.getElementById('email');
        const fullNameField = document.getElementById('fullName');
        if (emailField) emailField.value = currentUser.email;
        if (fullNameField) fullNameField.value = currentUser.name;
      }
      
      // Calcular totales
      const subtotal = cart.reduce((total, item) => {
        return total + (parseFloat(item.price) * item.quantity);
      }, 0);
      
      const shipping = 5.99; // Costo fijo de envío
      const total = subtotal + shipping;
      
      // Actualizar resumen
      const summarySubtotal = document.getElementById('summarySubtotal');
      const summaryShipping = document.getElementById('summaryShipping');
      const summaryTotal = document.getElementById('summaryTotal');
      
      if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
      if (summaryShipping) summaryShipping.textContent = `$${shipping.toFixed(2)}`;
      if (summaryTotal) summaryTotal.textContent = `$${total.toFixed(2)}`;
      
      // Verificar que el modal existe antes de mostrarlo
      if (!checkoutModal) {
        console.error('Modal de checkout no encontrado');
        return;
      }
      
      console.log('Abriendo modal de checkout');
      
      // Mostrar modal de checkout
      checkoutModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Actualizar pasos
      updateCheckoutSteps();
    }

    // Función para cerrar el modal de checkout
    function closeCheckoutModal() {
      if (checkoutModal) {
        checkoutModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    }

    // Funciones de validación para el checkout
    function validateLetters(input) {
      const errorElement = document.getElementById(input.id + 'Error');
      const regex = /^[A-Za-záéíóúñÁÉÍÓÚÑ\s]*$/;
      
      if (!regex.test(input.value)) {
        input.classList.add('error');
        if (errorElement) errorElement.style.display = 'block';
        return false;
      } else {
        input.classList.remove('error');
        if (errorElement) errorElement.style.display = 'none';
        return true;
      }
    }
    
    function validateNumbers(input) {
      const errorElement = document.getElementById(input.id + 'Error');
      const regex = /^\d*$/;
      
      if (!regex.test(input.value)) {
        input.classList.add('error');
        if (errorElement) errorElement.style.display = 'block';
        return false;
      } else {
        input.classList.remove('error');
        if (errorElement) errorElement.style.display = 'none';
        return true;
      }
    }
    
    // Función para validar código postal y autocompletar dirección
    async function validatePostalCode(input) {
      const postalCode = input.value.trim();
      const errorElement = document.getElementById('postalCodeError');
      const cityField = document.getElementById('city');
      const countryField = document.getElementById('country');
      
      // Validar que solo sean números
      if (!validateNumbers(input)) {
        return;
      }
      
      // Validar longitud para México (5 dígitos)
      if (countryField.value === 'MX' && postalCode.length === 5) {
        try {
          console.log('Validando código postal:', postalCode);
          const locationData = await fetchLocationByPostalCode(postalCode);
          
          if (locationData) {
            // Autocompletar ciudad y estado
            if (cityField && locationData.city) {
              cityField.value = locationData.city;
              cityField.classList.remove('error');
              
              // Crear selector de colonia si hay múltiples opciones
              if (locationData.colonies && locationData.colonies.length > 0) {
                showColonySelector(locationData.colonies);
              }
            }
            
            // Mostrar información adicional
            showLocationInfo(locationData);
            
            input.classList.remove('error');
            if (errorElement) errorElement.style.display = 'none';
            
          } else {
            input.classList.add('error');
            if (errorElement) {
              errorElement.textContent = 'Código postal no encontrado';
              errorElement.style.display = 'block';
            }
            clearLocationInfo();
          }
          
        } catch (error) {
          console.error('Error al validar código postal:', error);
          input.classList.add('error');
          if (errorElement) {
            errorElement.textContent = 'Error al validar código postal';
            errorElement.style.display = 'block';
          }
        }
      } else if (postalCode.length > 0 && postalCode.length < 5 && countryField.value === 'MX') {
        input.classList.add('error');
        if (errorElement) {
          errorElement.textContent = 'El código postal debe tener 5 dígitos';
          errorElement.style.display = 'block';
        }
      } else {
        input.classList.remove('error');
        if (errorElement) errorElement.style.display = 'none';
        clearLocationInfo();
      }
    }
    
    // Función para obtener ubicación por código postal
    async function fetchLocationByPostalCode(postalCode) {
      try {
        // Usar API de SEPOMEX (gratuita para códigos postales mexicanos)
        const response = await fetch(`https://api.sepomex.com/v1/codigo_postal/${postalCode}`);
        
        if (!response.ok) {
          // Si la API principal falla, usar API alternativa
          return await fetchLocationAlternative(postalCode);
        }
        
        const data = await response.json();
        
        if (data && data.codigo_postal) {
          return {
            postalCode: data.codigo_postal.codigo_postal,
            city: data.codigo_postal.municipio,
            state: data.codigo_postal.estado,
            colonies: data.codigo_postal.asentamientos || []
          };
        }
        
        return null;
      } catch (error) {
        console.error('Error en API de SEPOMEX:', error);
        return await fetchLocationAlternative(postalCode);
      }
    }
    
    // API alternativa para códigos postales
    async function fetchLocationAlternative(postalCode) {
      try {
        // Usar CodePostal.MX API (alternativa gratuita)
        const response = await fetch(`https://codepostal.mx/api/cp/${postalCode}`);
        
        if (!response.ok) {
          throw new Error('API no disponible');
        }
        
        const data = await response.json();
        
        if (data && data.length > 0) {
          const location = data[0];
          return {
            postalCode: location.codigo_postal,
            city: location.municipio,
            state: location.estado,
            colonies: data.map(item => ({
              nombre: item.asentamiento,
              tipo: item.tipo_asentamiento
            }))
          };
        }
        
        return null;
      } catch (error) {
        console.error('Error en API alternativa:', error);
        // Como último recurso, usar datos locales
        return getLocalLocationData(postalCode);
      }
    }
    
    // Datos locales para códigos postales comunes (fallback)
    function getLocalLocationData(postalCode) {
      const localData = {
        '01000': { city: 'Ciudad de México', state: 'CDMX', colonies: [{ nombre: 'San Ángel' }] },
        '03100': { city: 'Ciudad de México', state: 'CDMX', colonies: [{ nombre: 'Del Valle' }] },
        '06700': { city: 'Ciudad de México', state: 'CDMX', colonies: [{ nombre: 'Roma Norte' }] },
        '11000': { city: 'Ciudad de México', state: 'CDMX', colonies: [{ nombre: 'San Miguel Chapultepec' }] },
        '44100': { city: 'Guadalajara', state: 'Jalisco', colonies: [{ nombre: 'Centro' }] },
        '64000': { city: 'Monterrey', state: 'Nuevo León', colonies: [{ nombre: 'Centro' }] },
        '97000': { city: 'Mérida', state: 'Yucatán', colonies: [{ nombre: 'Centro' }] }
      };
      
      return localData[postalCode] || null;
    }
    
    // Mostrar selector de colonias
    function showColonySelector(colonies) {
      const cityField = document.getElementById('city');
      let colonySelector = document.getElementById('colonySelector');
      
      // Remover selector anterior si existe
      if (colonySelector) {
        colonySelector.remove();
      }
      
      if (colonies && colonies.length > 1) {
        colonySelector = document.createElement('div');
        colonySelector.id = 'colonySelector';
        colonySelector.className = 'form-group';
        
        colonySelector.innerHTML = `
          <label class="form-label">Colonia</label>
          <select class="form-input" id="colony">
            <option value="">Seleccionar colonia</option>
            ${colonies.map(colony => `
              <option value="${colony.nombre || colony}">${colony.nombre || colony}</option>
            `).join('')}
          </select>
        `;
        
        // Insertar después del campo de ciudad
        cityField.parentNode.parentNode.insertBefore(colonySelector, cityField.parentNode.nextSibling);
      }
    }
    
    // Mostrar información de ubicación
    function showLocationInfo(locationData) {
      let infoDiv = document.getElementById('locationInfo');
      
      if (!infoDiv) {
        infoDiv = document.createElement('div');
        infoDiv.id = 'locationInfo';
        infoDiv.className = 'location-info';
        
        const postalCodeField = document.getElementById('postalCode');
        postalCodeField.parentNode.appendChild(infoDiv);
      }
      
      infoDiv.innerHTML = `
        <div class="location-details">
          <i class="fas fa-map-marker-alt"></i>
          <span>${locationData.city}, ${locationData.state}</span>
        </div>
      `;
      
      infoDiv.style.display = 'block';
    }
    
    // Limpiar información de ubicación
    function clearLocationInfo() {
      const infoDiv = document.getElementById('locationInfo');
      const colonySelector = document.getElementById('colonySelector');
      
      if (infoDiv) infoDiv.style.display = 'none';
      if (colonySelector) colonySelector.remove();
    }

    function validateShippingForm() {
      let isValid = true;
      
      // Validar nombre
      const fullName = document.getElementById('fullName');
      if (!fullName || !validateLetters(fullName) || fullName.value.trim() === '') {
        isValid = false;
        if (fullName) fullName.classList.add('error');
      }
      
      // Validar email
      const email = document.getElementById('email');
      const emailError = document.getElementById('emailError');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email.value)) {
        email.classList.add('error');
        if (emailError) emailError.style.display = 'block';
        isValid = false;
      } else {
        email.classList.remove('error');
        if (emailError) emailError.style.display = 'none';
      }
      
      // Validar teléfono
      const phone = document.getElementById('phone');
      if (!phone || !validateNumbers(phone) || phone.value.trim() === '') {
        isValid = false;
        if (phone) phone.classList.add('error');
      }
      
      // Validar dirección
      const address = document.getElementById('address');
      if (!address || address.value.trim() === '') {
        if (address) address.classList.add('error');
        isValid = false;
      } else {
        address.classList.remove('error');
      }
      
      // Validar ciudad
      const city = document.getElementById('city');
      if (!city || !validateLetters(city) || city.value.trim() === '') {
        isValid = false;
        if (city) city.classList.add('error');
      }
      
      // Validar código postal
      const postalCode = document.getElementById('postalCode');
      if (!postalCode || !validateNumbers(postalCode) || postalCode.value.trim() === '') {
        isValid = false;
        if (postalCode) postalCode.classList.add('error');
      }
      
      // Validar país
      const country = document.getElementById('country');
      if (!country || country.value === '') {
        if (country) country.classList.add('error');
        isValid = false;
      } else {
        country.classList.remove('error');
      }
      
      // Si es válido, avanzar al siguiente paso
      if (isValid) {
        currentStep = 2;
        updateCheckoutSteps();
        console.log('Avanzando al paso 2: Pago');
      } else {
        console.log('Formulario de envío inválido');
        alert('Por favor, completa todos los campos correctamente.');
      }
    }

    function validatePaymentForm() {
      let isValid = true;
      
      // Verificar que se haya seleccionado un método de pago
      if (!selectedPaymentMethod || selectedPaymentMethod === '') {
        alert('Por favor, selecciona un método de pago');
        return false;
      }
      
      // Si es tarjeta, validar los campos de tarjeta
      if (selectedPaymentMethod === 'card') {
        // Validar número de tarjeta (16 dígitos sin contar espacios)
        const cardNumber = document.getElementById('cardNumber');
        const cardValue = cardNumber ? cardNumber.value.replace(/\s+/g, '') : '';
        if (cardValue.length !== 16) {
          if (cardNumber) {
            cardNumber.classList.add('error');
            const errorElement = document.getElementById('cardNumberError');
            if (errorElement) errorElement.style.display = 'block';
          }
          isValid = false;
        }
        
        // Validar fecha de expiración
        const expiryDate = document.getElementById('expiryDate');
        const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
        if (!expiryDate || !expiryRegex.test(expiryDate.value)) {
          if (expiryDate) {
            expiryDate.classList.add('error');
            const errorElement = document.getElementById('expiryDateError');
            if (errorElement) errorElement.style.display = 'block';
          }
          isValid = false;
        }
        
        // Validar CVV (3-4 dígitos)
        const cvv = document.getElementById('cvv');
        if (!cvv || cvv.value.length < 3 || cvv.value.length > 4 || !/^\d+$/.test(cvv.value)) {
          if (cvv) {
            cvv.classList.add('error');
            const errorElement = document.getElementById('cvvError');
            if (errorElement) errorElement.style.display = 'block';
          }
          isValid = false;
        }
        
        // Validar nombre en tarjeta
        const cardName = document.getElementById('cardName');
        if (!cardName || !validateLetters(cardName) || cardName.value.trim() === '') {
          isValid = false;
        }
      }
      
      // Si es válido, avanzar al siguiente paso
      if (isValid) {
        currentStep = 3;
        updateCheckoutSteps();
        console.log('Avanzando al paso 3: Confirmación');
      } else {
        console.log('Formulario de pago inválido');
      }
    }

    function selectPaymentMethod(element, method) {
      // Quitar la selección de todos los métodos
      const methods = document.querySelectorAll('.payment-method');
      methods.forEach(m => m.classList.remove('selected'));
      
      // Seleccionar el método actual
      element.classList.add('selected');
      selectedPaymentMethod = method;
      
      console.log('Método de pago seleccionado:', method);
      
      // Mostrar u ocultar formulario de tarjeta según corresponda
      const cardForm = document.getElementById('creditCardForm');
      if (cardForm) {
        if (method === 'card') {
          cardForm.style.display = 'block';
        } else {
          cardForm.style.display = 'none';
        }
      }
    }

    // Funciones para formatear campos de pago
    function formatCardNumber(input) {
      // Eliminar todos los espacios existentes
      let value = input.value.replace(/\s+/g, '');
      
      // Validar que solo sean números
      if (!/^\d*$/.test(value)) {
        input.value = value.replace(/\D/g, '');
        return;
      }
      
      // Agregar espacios cada 4 dígitos
      let formattedValue = '';
      for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
          formattedValue += ' ';
        }
        formattedValue += value[i];
      }
      
      input.value = formattedValue;
      
      // Validar longitud (16 dígitos sin contar espacios)
      const errorElement = document.getElementById('cardNumberError');
      if (value.length !== 16 && value.length > 0) {
        input.classList.add('error');
        if (errorElement) errorElement.style.display = 'block';
      } else {
        input.classList.remove('error');
        if (errorElement) errorElement.style.display = 'none';
      }
    }
    
    function formatExpiryDate(input) {
      let value = input.value.replace(/\D/g, '');
      
      if (value.length > 0) {
        // Si el primer dígito es mayor a 1, agregar 0 delante
        if (value.length === 1 && parseInt(value) > 1) {
          value = '0' + value;
        }
        
        // Si tenemos al menos 2 dígitos, agregar la barra
        if (value.length >= 2) {
          value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
      }
      
      input.value = value;
      
      // Validar formato
      const errorElement = document.getElementById('expiryDateError');
      const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
      
      if (!regex.test(value) && value.length > 0) {
        input.classList.add('error');
        if (errorElement) errorElement.style.display = 'block';
      } else {
        input.classList.remove('error');
        if (errorElement) errorElement.style.display = 'none';
      }
    }

    // Cerrar modales cuando se hace clic en el overlay
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('auth-modal')) {
        if (e.target.id === 'loginModal') {
          closeLoginModal();
        } else if (e.target.id === 'registerModal') {
          closeRegisterModal();
        }
      }
    });

    // Cerrar modales con la tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const loginModal = document.getElementById('loginModal');
        const registerModal = document.getElementById('registerModal');
        
        if (loginModal.classList.contains('active')) {
          closeLoginModal();
        }
        if (registerModal.classList.contains('active')) {
          closeRegisterModal();
        }
      }
    });

    // Estilo para las notificaciones
    const style = document.createElement('style');
    style.textContent = `
      .added-to-cart-notification {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--color-success);
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 3000;
        transition: transform 0.3s ease;
      }
      .added-to-cart-notification.show {
        transform: translateX(-50%) translateY(0);
      }
    `;
    document.head.appendChild(style);
  