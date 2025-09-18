
        // Dados da aplicação
        let reservations = JSON.parse(localStorage.getItem('storeReservations')) || [];
        let tables = JSON.parse(localStorage.getItem('storeTables')) || [
            { id: 1, name: "Mesa 1", capacity: 4, location: "Área Principal", status: "disponivel" },
            { id: 2, name: "Mesa 2", capacity: 2, location: "Área Romântica", status: "disponivel" },
            { id: 3, name: "Mesa 3", capacity: 6, location: "Área Familiar", status: "disponivel" },
            { id: 4, name: "Mesa 4", capacity: 8, location: "Área de Eventos", status: "disponivel" },
            { id: 5, name: "Mesa 5", capacity: 4, location: "Área Principal", status: "disponivel" }
        ];
        
        let banners = JSON.parse(localStorage.getItem('storeBanners')) || [
            {
                id: 1,
                title: "Bem-vindo à Nossa Loja!",
                subtitle: "Produtos de qualidade com os melhores preços",
                background: "from-purple-600 to-blue-600",
                buttonText: "Ver Produtos",
                buttonLink: "#produtos",
                order: 1,
                status: "ativo"
            },
            {
                id: 2,
                title: "Ofertas Especiais!",
                subtitle: "Descontos de até 50% em produtos selecionados",
                background: "from-green-600 to-teal-600",
                buttonText: "Aproveitar",
                buttonLink: "#ofertas",
                order: 2,
                status: "ativo"
            }
        ];

        let categories = JSON.parse(localStorage.getItem('storeCategories')) || [
            { 
                id: 1, 
                name: "Eletrônicos", 
                icon: "fas fa-laptop", 
                status: "ativo",
                fields: {
                    enableSize: false,
                    enableWeight: true,
                    enableLength: false,
                    enableColor: true,
                    enableImage: true
                }
            },
            { 
                id: 2, 
                name: "Roupas", 
                icon: "fas fa-tshirt", 
                status: "ativo",
                fields: {
                    enableSize: true,
                    enableWeight: false,
                    enableLength: false,
                    enableColor: true,
                    enableImage: true
                }
            },
            { 
                id: 3, 
                name: "Casa", 
                icon: "fas fa-home", 
                status: "ativo",
                fields: {
                    enableSize: false,
                    enableWeight: true,
                    enableLength: true,
                    enableColor: true,
                    enableImage: true
                }
            },
            { 
                id: 4, 
                name: "Esportes", 
                icon: "fas fa-dumbbell", 
                status: "ativo",
                fields: {
                    enableSize: true,
                    enableWeight: true,
                    enableLength: false,
                    enableColor: true,
                    enableImage: true
                }
            },
            { 
                id: 5, 
                name: "Farmácia", 
                icon: "fas fa-pills", 
                status: "ativo",
                fields: {
                    enableSize: false,
                    enableWeight: true,
                    enableLength: false,
                    enableColor: false,
                    enableImage: true
                }
            },
            { 
                id: 6, 
                name: "Bijuteria", 
                icon: "fas fa-gem", 
                status: "ativo",
                fields: {
                    enableSize: false,
                    enableWeight: true,
                    enableLength: false,
                    enableColor: true,
                    enableImage: true
                }
            }
        ];

        let products = JSON.parse(localStorage.getItem('storeProducts')) || [
            {
                id: 1,
                name: "Smartphone Samsung Galaxy",
                category: "eletronicos",
                price: 899.99,
                originalPrice: 999.99,
                stock: 15,
                description: "Smartphone com tela de 6.1 polegadas, 128GB de armazenamento",
                status: "ativo",
                image: "📱",
                imageUrl: "",
                sizes: [],
                colors: ["Preto", "Branco", "Azul"],
                weight: 0.18,
                length: null,
                featured: true,
                onSale: true
            },
            {
                id: 2,
                name: "Camiseta Básica",
                category: "roupas",
                price: 29.99,
                stock: 50,
                description: "Camiseta 100% algodão, disponível em várias cores",
                status: "ativo",
                image: "👕",
                imageUrl: "",
                sizes: ["P", "M", "G", "GG"],
                colors: ["Branco", "Preto", "Azul", "Vermelho"],
                weight: null,
                length: null,
                featured: true,
                onSale: false
            },
            {
                id: 3,
                name: "Cafeteira Elétrica",
                category: "casa",
                price: 149.99,
                originalPrice: 199.99,
                stock: 8,
                description: "Cafeteira automática para 12 xícaras",
                status: "ativo",
                image: "☕",
                imageUrl: "",
                sizes: [],
                colors: ["Preto", "Branco"],
                weight: 2.5,
                length: 0.35,
                featured: false,
                onSale: true
            },
            {
                id: 4,
                name: "Tênis Esportivo",
                category: "esportes",
                price: 199.99,
                stock: 25,
                description: "Tênis para corrida com tecnologia de amortecimento",
                status: "ativo",
                image: "👟",
                imageUrl: "",
                sizes: ["37", "38", "39", "40", "41", "42", "43"],
                colors: ["Preto", "Branco", "Azul"],
                weight: 0.8,
                length: null,
                featured: true,
                onSale: false
            },
            {
                id: 5,
                name: "Paracetamol 500mg",
                category: "farmacia",
                price: 12.99,
                stock: 100,
                description: "Analgésico e antitérmico - Caixa com 20 comprimidos",
                status: "ativo",
                image: "💊",
                imageUrl: "",
                sizes: [],
                colors: [],
                weight: 0.05,
                length: null,
                featured: false,
                onSale: false
            },
            {
                id: 6,
                name: "Colar Dourado",
                category: "bijuteria",
                price: 45.99,
                originalPrice: 65.99,
                stock: 30,
                description: "Colar folheado a ouro com pingente de coração",
                status: "ativo",
                image: "💎",
                imageUrl: "",
                sizes: [],
                colors: ["Dourado", "Prateado"],
                weight: 0.02,
                length: null,
                featured: true,
                onSale: true
            }
        ];

        let orders = JSON.parse(localStorage.getItem('storeOrders')) || [];
        let cart = [];
        let adminCart = [];
        let currentCategory = 'all';
        let isAdminLoggedIn = false;
        let editingProductId = null;
        let editingCategoryId = null;
        let editingCouponId = null;
        let editingBannerId = null;
        let editingReservationId = null;
        let currentBannerIndex = 0;
        let currentProductIndex = 0;
        let currentFeaturedIndex = 0;
        let currentOfferIndex = 0;
        let bannerInterval = null;
        let isCarouselView = true;
        let appliedCoupon = null;
        let customerAppliedCoupon = null;
        let deliveryType = 'delivery';
        let customerDeliveryType = 'delivery';

        // Cupons
        let coupons = JSON.parse(localStorage.getItem('storeCoupons')) || [
            {
                id: 1,
                code: "DESCONTO10",
                type: "percentage",
                value: 10,
                minValue: 50,
                expiry: "2024-12-31",
                usageLimit: 100,
                usedCount: 0,
                status: "ativo"
            },
            {
                id: 2,
                code: "FRETE15",
                type: "fixed",
                value: 15,
                minValue: 30,
                expiry: "2024-12-31",
                usageLimit: 0,
                usedCount: 0,
                status: "ativo"
            }
        ];

        // Configurações da loja
        let storeSettings = JSON.parse(localStorage.getItem('storeSettings')) || {
            name: "Loja Online",
            whatsapp: "5511999999999",
            deliveryFee: 5.00,
            freeShippingMin: 50.00,
            address: "Rua Exemplo, 123 - Centro - São Paulo, SP",
            waiterMode: false, // Sistema de garçom digital
            logo: {
                url: "",
                size: "medium" // small, medium, large
            },
            systemColor: "blue" // blue, green, purple, red, orange, teal, indigo, pink
        };

        // Inicialização
        document.addEventListener('DOMContentLoaded', function() {
            initializeStore();
            setupEventListeners();
        });

        function initializeStore() {
            loadBanners();
            loadFeaturedProducts();
            loadOfferProducts();
            loadProducts();
            updateCartDisplay();
            loadCartFromStorage();
            updateWaiterModeDisplay();
            updateCustomerDeliveryFeeDisplay();
            applyVisualSettings();
            updateFooterInfo();
            startBannerAutoSlide();
        }

        function setupEventListeners() {
            // Busca
            document.getElementById('searchInput').addEventListener('input', handleSearch);
            document.getElementById('mobileSearchInput').addEventListener('input', handleSearch);
            
            // Filtros
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const category = e.target.closest('.category-btn').dataset.category;
                    filterByCategory(category);
                });
            });
            
            // Ordenação
            document.getElementById('sortSelect').addEventListener('change', sortProducts);
            
            // Carrinho
            document.getElementById('cartBtn').addEventListener('click', openCartModal);
            document.getElementById('closeCartModal').addEventListener('click', closeCartModal);
            
            // Checkout
            document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);
            document.getElementById('closeCheckoutModal').addEventListener('click', closeCheckoutModal);
            document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
            
            // Admin
            document.getElementById('adminBtn').addEventListener('click', openAdminLogin);
            document.getElementById('closeAdminLogin').addEventListener('click', closeAdminLogin);
            document.getElementById('adminLoginForm').addEventListener('submit', handleAdminLogin);
            document.getElementById('logoutAdmin').addEventListener('click', logoutAdmin);
            
            // Admin Navigation
            document.querySelectorAll('.admin-nav-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const section = e.target.closest('.admin-nav-item').dataset.section;
                    showAdminSection(section);
                });
            });
            
            // Categorias Admin
            document.getElementById('addCategoryBtn').addEventListener('click', () => openCategoryModal());
            document.getElementById('closeCategoryModal').addEventListener('click', closeCategoryModal);
            document.getElementById('cancelCategoryModal').addEventListener('click', closeCategoryModal);
            document.getElementById('categoryForm').addEventListener('submit', handleCategorySave);
            
            // Produtos Admin
            document.getElementById('addProductBtn').addEventListener('click', () => openProductModal());
            document.getElementById('closeProductModal').addEventListener('click', closeProductModal);
            document.getElementById('cancelProductModal').addEventListener('click', closeProductModal);
            document.getElementById('productForm').addEventListener('submit', handleProductSave);
            
            // Relatórios
            document.getElementById('generateReportBtn').addEventListener('click', generateReport);
            document.getElementById('exportReportBtn').addEventListener('click', exportReport);
            
            // Configurações
            document.getElementById('settingsForm').addEventListener('submit', handleSettingsSave);
            
            // Carrinho Admin
            document.getElementById('adminProductSearch').addEventListener('input', handleAdminProductSearch);
            document.getElementById('applyCouponBtn').addEventListener('click', applyCoupon);
            document.getElementById('adminCheckoutBtn').addEventListener('click', openAdminCheckoutModal);
            document.getElementById('clearAdminCartBtn').addEventListener('click', clearAdminCart);
            document.getElementById('closeAdminCheckoutModal').addEventListener('click', closeAdminCheckoutModal);
            document.getElementById('adminCheckoutForm').addEventListener('submit', handleAdminCheckout);
            
            // Cupons Admin
            document.getElementById('addCouponBtn').addEventListener('click', () => openCouponModal());
            document.getElementById('closeCouponModal').addEventListener('click', closeCouponModal);
            document.getElementById('cancelCouponModal').addEventListener('click', closeCouponModal);
            document.getElementById('couponForm').addEventListener('submit', handleCouponSave);
            
            // Tipo de entrega
            document.querySelectorAll('input[name="deliveryType"]').forEach(radio => {
                radio.addEventListener('change', handleDeliveryTypeChange);
            });
            
            // Tipo de entrega do cliente
            document.querySelectorAll('input[name="customerDeliveryType"]').forEach(radio => {
                radio.addEventListener('change', handleCustomerDeliveryTypeChange);
            });
            
            // Cupom do cliente
            document.getElementById('applyCustomerCoupon').addEventListener('click', applyCustomerCoupon);
            
            // Garçom Digital
            document.getElementById('waiterModeToggle').addEventListener('change', toggleWaiterMode);
            document.getElementById('waiterSettingsForm').addEventListener('submit', handleWaiterSettingsSave);
            document.getElementById('refreshWaiterOrders').addEventListener('click', loadWaiterOrders);
            
            // Carrosseis
            document.getElementById('prevBanner').addEventListener('click', prevBanner);
            document.getElementById('nextBanner').addEventListener('click', nextBanner);
            document.getElementById('prevProduct').addEventListener('click', prevProduct);
            document.getElementById('nextProduct').addEventListener('click', nextProduct);
            document.getElementById('prevFeaturedProduct').addEventListener('click', prevFeaturedProduct);
            document.getElementById('nextFeaturedProduct').addEventListener('click', nextFeaturedProduct);
            document.getElementById('prevOfferProduct').addEventListener('click', prevOfferProduct);
            document.getElementById('nextOfferProduct').addEventListener('click', nextOfferProduct);
            document.getElementById('viewAllProducts').addEventListener('click', scrollToAllProducts);
            document.getElementById('viewAllOffers').addEventListener('click', scrollToOffers);
            document.getElementById('toggleProductView').addEventListener('click', toggleProductView);
            
            // Banners Admin
            document.getElementById('addBannerBtn').addEventListener('click', () => openBannerModal());
            document.getElementById('closeBannerModal').addEventListener('click', closeBannerModal);
            document.getElementById('cancelBannerModal').addEventListener('click', closeBannerModal);
            document.getElementById('bannerForm').addEventListener('submit', handleBannerSave);
            
            // Campos de Produto
            document.getElementById('productCategory').addEventListener('change', handleProductCategoryChange);
            document.getElementById('productImageFile').addEventListener('change', handleProductImageFile);
            document.getElementById('productImageUrl').addEventListener('input', handleProductImageUrl);
            document.getElementById('removeProductImage').addEventListener('click', removeProductImagePreview);
            
            // Configurações Visuais
            document.getElementById('visualSettingsForm').addEventListener('submit', handleVisualSettingsSave);
            document.getElementById('logoImageFile').addEventListener('change', handleLogoImageFile);
            document.getElementById('logoImageUrl').addEventListener('input', handleLogoImageUrl);
            document.getElementById('removeLogoImage').addEventListener('click', removeLogoImagePreview);
            document.querySelectorAll('input[name="systemColor"]').forEach(radio => {
                radio.addEventListener('change', updateSystemColorPreview);
            });
            document.querySelectorAll('input[name="logoSize"]').forEach(radio => {
                radio.addEventListener('change', updateLogoSizePreview);
            });
            document.getElementById('storeName').addEventListener('input', updateStoreNamePreview);
            
            // Banners
            document.getElementById('bannerImageFile').addEventListener('change', handleBannerImageFile);
            document.getElementById('bannerImageUrl').addEventListener('input', handleBannerImageUrl);
            document.getElementById('removeBannerImage').addEventListener('click', removeBannerImagePreview);
            
            // Reservas Admin
            document.getElementById('addReservationBtn').addEventListener('click', () => openReservationModal());
            document.getElementById('closeReservationModal').addEventListener('click', closeReservationModal);
            document.getElementById('cancelReservationModal').addEventListener('click', closeReservationModal);
            document.getElementById('reservationForm').addEventListener('submit', handleReservationSave);
            document.getElementById('reservationEventType').addEventListener('change', handleReservationEventTypeChange);
            document.getElementById('categoryEnableReservation').addEventListener('change', toggleReservationSettings);
            document.getElementById('categoryRequireAdvance').addEventListener('change', toggleAdvanceTimeSettings);
            document.getElementById('filterReservationsBtn').addEventListener('click', filterReservations);
        }

        // Produtos da loja
        function loadProducts(category = 'all', searchTerm = '') {
            const filteredProducts = products.filter(product => {
                if (product.status !== 'ativo') return false;
                
                const matchesCategory = category === 'all' || product.category === category;
                const matchesSearch = searchTerm === '' || 
                    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    product.description.toLowerCase().includes(searchTerm.toLowerCase());
                
                return matchesCategory && matchesSearch;
            });

            if (isCarouselView) {
                displayProductsCarousel(filteredProducts);
            } else {
                displayProductsGrid(filteredProducts);
            }
        }

        // Banners
        function loadBanners() {
            const activeBanners = banners.filter(banner => banner.status === 'ativo')
                                        .sort((a, b) => a.order - b.order);
            
            const carousel = document.getElementById('bannerCarousel');
            const indicators = document.getElementById('bannerIndicators');
            
            if (activeBanners.length === 0) {
                carousel.innerHTML = `
                    <div class="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
                        <div class="container mx-auto px-4 text-center">
                            <h2 class="text-4xl font-bold mb-4">Bem-vindo à Nossa Loja!</h2>
                            <p class="text-xl mb-8">Produtos de qualidade com os melhores preços</p>
                        </div>
                    </div>
                `;
                indicators.innerHTML = '';
                return;
            }
            
            carousel.innerHTML = activeBanners.map(banner => {
                const backgroundStyle = banner.backgroundType === 'image' && banner.imageUrl ? 
                    `background-image: url('${banner.imageUrl}'); background-size: cover; background-position: center; background-repeat: no-repeat;` :
                    '';
                const backgroundClass = banner.backgroundType === 'image' ? 'bg-black/50' : `bg-gradient-to-r ${banner.background}`;
                
                return `
                    <div class="w-full ${backgroundClass} text-white py-16 flex-shrink-0 relative" style="${backgroundStyle}">
                        ${banner.backgroundType === 'image' && banner.imageUrl ? '<div class="absolute inset-0 bg-black/40"></div>' : ''}
                        <div class="container mx-auto px-4 text-center relative z-10">
                            <h2 class="text-4xl font-bold mb-4 drop-shadow-lg">${banner.title}</h2>
                            ${banner.subtitle ? `<p class="text-xl mb-8 drop-shadow-lg">${banner.subtitle}</p>` : ''}
                            ${banner.buttonText ? `
                                <button onclick="window.location.href='${banner.buttonLink || '#'}'" class="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 smooth-transition shadow-lg">
                                    ${banner.buttonText}
                                </button>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');
            
            indicators.innerHTML = activeBanners.map((_, index) => `
                <button onclick="goToBanner(${index})" class="w-3 h-3 rounded-full ${index === 0 ? 'bg-white' : 'bg-white/50'} hover:bg-white transition-all"></button>
            `).join('');
            
            updateBannerPosition();
        }

        function nextBanner() {
            const activeBanners = banners.filter(banner => banner.status === 'ativo');
            if (activeBanners.length <= 1) return;
            
            currentBannerIndex = (currentBannerIndex + 1) % activeBanners.length;
            updateBannerPosition();
        }

        function prevBanner() {
            const activeBanners = banners.filter(banner => banner.status === 'ativo');
            if (activeBanners.length <= 1) return;
            
            currentBannerIndex = currentBannerIndex === 0 ? activeBanners.length - 1 : currentBannerIndex - 1;
            updateBannerPosition();
        }

        function goToBanner(index) {
            currentBannerIndex = index;
            updateBannerPosition();
        }

        function updateBannerPosition() {
            const carousel = document.getElementById('bannerCarousel');
            const indicators = document.getElementById('bannerIndicators');
            
            carousel.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
            
            // Atualizar indicadores
            indicators.querySelectorAll('button').forEach((btn, index) => {
                if (index === currentBannerIndex) {
                    btn.className = 'w-3 h-3 rounded-full bg-white hover:bg-white transition-all';
                } else {
                    btn.className = 'w-3 h-3 rounded-full bg-white/50 hover:bg-white transition-all';
                }
            });
        }

        function startBannerAutoSlide() {
            const activeBanners = banners.filter(banner => banner.status === 'ativo');
            if (activeBanners.length <= 1) return;
            
            bannerInterval = setInterval(() => {
                nextBanner();
            }, 5000); // Muda a cada 5 segundos
        }

        function stopBannerAutoSlide() {
            if (bannerInterval) {
                clearInterval(bannerInterval);
                bannerInterval = null;
            }
        }

        // Produtos Carrossel
        function displayProductsCarousel(productsToShow) {
            const carousel = document.getElementById('productsCarousel');
            const slider = document.getElementById('productsSlider');
            const grid = document.getElementById('productsGrid');
            const noProducts = document.getElementById('noProducts');
            
            carousel.classList.remove('hidden');
            grid.classList.add('hidden');
            
            if (productsToShow.length === 0) {
                carousel.classList.add('hidden');
                noProducts.classList.remove('hidden');
                return;
            }
            
            noProducts.classList.add('hidden');
            
            slider.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
            
            currentProductIndex = 0;
            updateProductCarouselPosition();
        }

        function displayProductsGrid(productsToShow) {
            const carousel = document.getElementById('productsCarousel');
            const grid = document.getElementById('productsGrid');
            const noProducts = document.getElementById('noProducts');
            
            carousel.classList.add('hidden');
            grid.classList.remove('hidden');
            
            if (productsToShow.length === 0) {
                grid.classList.add('hidden');
                noProducts.classList.remove('hidden');
                return;
            }
            
            noProducts.classList.add('hidden');
            
            grid.innerHTML = productsToShow.map(product => 
                createProductCard(product).replace('w-80 flex-shrink-0 mr-6', 'w-full')
            ).join('');
        }

        function nextProduct() {
            const slider = document.getElementById('productsSlider');
            const cardWidth = 320; // largura do card + margem
            const visibleCards = Math.floor(slider.parentElement.clientWidth / cardWidth);
            const totalCards = slider.children.length;
            const maxIndex = Math.max(0, totalCards - visibleCards);
            
            if (currentProductIndex < maxIndex) {
                currentProductIndex++;
                slider.style.transform = `translateX(-${currentProductIndex * cardWidth}px)`;
            }
        }

        function prevProduct() {
            const slider = document.getElementById('productsSlider');
            const cardWidth = 320; // largura do card + margem
            
            if (currentProductIndex > 0) {
                currentProductIndex--;
                slider.style.transform = `translateX(-${currentProductIndex * cardWidth}px)`;
            }
        }

        function updateProductCarouselPosition() {
            const slider = document.getElementById('productsSlider');
            currentProductIndex = 0;
            slider.style.transform = `translateX(0px)`;
        }

        // Produtos em Destaque
        function loadFeaturedProducts() {
            const featuredProducts = products.filter(product => 
                product.status === 'ativo' && product.featured
            );
            
            displayFeaturedProducts(featuredProducts);
        }

        function displayFeaturedProducts(productsToShow) {
            const slider = document.getElementById('featuredProductsSlider');
            
            if (productsToShow.length === 0) {
                slider.innerHTML = '<div class="w-full text-center py-8 text-gray-500">Nenhum produto em destaque</div>';
                return;
            }
            
            slider.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
            currentFeaturedIndex = 0;
        }

        function nextFeaturedProduct() {
            const slider = document.getElementById('featuredProductsSlider');
            const cardWidth = 320;
            const visibleCards = Math.floor(slider.parentElement.clientWidth / cardWidth);
            const totalCards = slider.children.length;
            const maxIndex = Math.max(0, totalCards - visibleCards);
            
            if (currentFeaturedIndex < maxIndex) {
                currentFeaturedIndex++;
                slider.style.transform = `translateX(-${currentFeaturedIndex * cardWidth}px)`;
            }
        }

        function prevFeaturedProduct() {
            const slider = document.getElementById('featuredProductsSlider');
            const cardWidth = 320;
            
            if (currentFeaturedIndex > 0) {
                currentFeaturedIndex--;
                slider.style.transform = `translateX(-${currentFeaturedIndex * cardWidth}px)`;
            }
        }

        // Produtos em Oferta
        function loadOfferProducts() {
            const offerProducts = products.filter(product => 
                product.status === 'ativo' && product.onSale
            );
            
            displayOfferProducts(offerProducts);
        }

        function displayOfferProducts(productsToShow) {
            const slider = document.getElementById('offersProductsSlider');
            
            if (productsToShow.length === 0) {
                slider.innerHTML = '<div class="w-full text-center py-8 text-gray-500">Nenhum produto em oferta</div>';
                return;
            }
            
            slider.innerHTML = productsToShow.map(product => createProductCard(product, true)).join('');
            currentOfferIndex = 0;
        }

        function nextOfferProduct() {
            const slider = document.getElementById('offersProductsSlider');
            const cardWidth = 320;
            const visibleCards = Math.floor(slider.parentElement.clientWidth / cardWidth);
            const totalCards = slider.children.length;
            const maxIndex = Math.max(0, totalCards - visibleCards);
            
            if (currentOfferIndex < maxIndex) {
                currentOfferIndex++;
                slider.style.transform = `translateX(-${currentOfferIndex * cardWidth}px)`;
            }
        }

        function prevOfferProduct() {
            const slider = document.getElementById('offersProductsSlider');
            const cardWidth = 320;
            
            if (currentOfferIndex > 0) {
                currentOfferIndex--;
                slider.style.transform = `translateX(-${currentOfferIndex * cardWidth}px)`;
            }
        }

        // Função para criar card de produto
        function createProductCard(product, showDiscount = false) {
            const hasDiscount = showDiscount && product.originalPrice && product.originalPrice > product.price;
            const discountPercent = hasDiscount ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
            
            return `
                <div class="w-80 flex-shrink-0 mr-6">
                    <div class="product-card bg-white rounded-lg shadow-md overflow-hidden smooth-transition cursor-pointer hover:shadow-lg relative">
                        ${hasDiscount ? `
                            <div class="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
                                -${discountPercent}%
                            </div>
                        ` : ''}
                        ${product.featured ? `
                            <div class="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
                                ⭐ Destaque
                            </div>
                        ` : ''}
                        <div class="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-6xl overflow-hidden">
                            ${product.imageUrl ? 
                                `<img src="${product.imageUrl}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                                 <div class="w-full h-full flex items-center justify-center text-6xl" style="display:none;">${product.image}</div>` :
                                product.image
                            }
                        </div>
                        <div class="p-4">
                            <h3 class="font-bold text-lg mb-2">${product.name}</h3>
                            <p class="text-gray-600 text-sm mb-2">${product.description}</p>
                            
                            <!-- Informações adicionais -->
                            <div class="text-xs text-gray-500 mb-3 space-y-1">
                                ${product.sizes && product.sizes.length > 0 ? 
                                    `<div><strong>Tamanhos:</strong> ${product.sizes.join(', ')}</div>` : ''
                                }
                                ${product.colors && product.colors.length > 0 ? 
                                    `<div><strong>Cores:</strong> ${product.colors.join(', ')}</div>` : ''
                                }
                                ${product.weight ? 
                                    `<div><strong>Peso:</strong> ${product.weight}kg</div>` : ''
                                }
                                ${product.length ? 
                                    `<div><strong>Medida:</strong> ${product.length}m</div>` : ''
                                }
                            </div>
                            
                            <div class="flex justify-between items-center mb-3">
                                <div class="flex flex-col">
                                    ${hasDiscount ? `
                                        <span class="text-sm text-gray-400 line-through">R$ ${product.originalPrice.toFixed(2).replace('.', ',')}</span>
                                    ` : ''}
                                    <span class="text-2xl font-bold ${hasDiscount ? 'text-red-600' : 'text-blue-600'}">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                                </div>
                                <span class="text-sm text-gray-500">Estoque: ${product.stock}</span>
                            </div>
                            <button onclick="addToCart(${product.id})" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 smooth-transition">
                                <i class="fas fa-cart-plus mr-2"></i>
                                Adicionar ao Carrinho
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }

        function scrollToAllProducts() {
            document.querySelector('#productsCarousel').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }

        function scrollToOffers() {
            document.querySelector('#offersProductsCarousel').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }

        function toggleProductView() {
            isCarouselView = !isCarouselView;
            const button = document.getElementById('toggleProductView');
            
            if (isCarouselView) {
                button.innerHTML = '<i class="fas fa-th mr-2"></i>Ver em Grade';
            } else {
                button.innerHTML = '<i class="fas fa-images mr-2"></i>Ver Carrossel';
            }
            
            loadProducts(currentCategory);
        }

        function handleSearch(e) {
            const searchTerm = e.target.value;
            loadProducts(currentCategory, searchTerm);
        }

        function filterByCategory(category) {
            currentCategory = category;
            const searchTerm = document.getElementById('searchInput').value || 
                             document.getElementById('mobileSearchInput').value;
            loadProducts(category, searchTerm);
            
            // Atualizar botões
            document.querySelectorAll('.category-btn').forEach(btn => {
                if (btn.dataset.category === category) {
                    btn.className = 'category-btn bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 smooth-transition';
                } else {
                    btn.className = 'category-btn bg-white border-2 border-gray-300 px-6 py-3 rounded-full hover:border-blue-600 smooth-transition';
                }
            });
        }

        function sortProducts() {
            const sortBy = document.getElementById('sortSelect').value;
            const grid = document.getElementById('productsGrid');
            const productCards = Array.from(grid.children);
            
            productCards.sort((a, b) => {
                const aName = a.querySelector('h3').textContent;
                const bName = b.querySelector('h3').textContent;
                const aPrice = parseFloat(a.querySelector('.text-2xl').textContent.replace('R$ ', '').replace(',', '.'));
                const bPrice = parseFloat(b.querySelector('.text-2xl').textContent.replace('R$ ', '').replace(',', '.'));
                
                switch (sortBy) {
                    case 'name':
                        return aName.localeCompare(bName);
                    case 'price-low':
                        return aPrice - bPrice;
                    case 'price-high':
                        return bPrice - aPrice;
                    default:
                        return 0;
                }
            });
            
            productCards.forEach(card => grid.appendChild(card));
        }

        // Carrinho
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product || product.stock <= 0) {
                showNotification('Produto indisponível', 'error');
                return;
            }
            
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                if (existingItem.quantity < product.stock) {
                    existingItem.quantity++;
                } else {
                    showNotification('Estoque insuficiente', 'error');
                    return;
                }
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    image: product.image
                });
            }
            
            updateCartDisplay();
            saveCartToStorage();
            showNotification('Produto adicionado ao carrinho!', 'success');
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCartDisplay();
            saveCartToStorage();
        }

        function updateCartQuantity(productId, newQuantity) {
            const item = cart.find(item => item.id === productId);
            const product = products.find(p => p.id === productId);
            
            if (newQuantity <= 0) {
                removeFromCart(productId);
                return;
            }
            
            if (newQuantity > product.stock) {
                showNotification('Estoque insuficiente', 'error');
                return;
            }
            
            if (item) {
                item.quantity = newQuantity;
                updateCartDisplay();
                saveCartToStorage();
            }
        }

        function updateCartDisplay() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            // Calcular desconto do cliente
            let discount = 0;
            if (customerAppliedCoupon) {
                if (customerAppliedCoupon.type === 'percentage') {
                    discount = subtotal * (customerAppliedCoupon.value / 100);
                } else {
                    discount = customerAppliedCoupon.value;
                }
            }
            
            // Taxa de entrega do cliente
            const deliveryFee = customerDeliveryType === 'delivery' ? storeSettings.deliveryFee : 0;
            const total = subtotal - discount + deliveryFee;
            
            // Contador do carrinho
            if (totalItems > 0) {
                cartCount.textContent = totalItems;
                cartCount.classList.remove('hidden');
            } else {
                cartCount.classList.add('hidden');
            }
            
            // Itens do carrinho
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="text-center py-8 text-gray-500">
                        <i class="fas fa-shopping-cart text-4xl mb-4"></i>
                        <p>Seu carrinho está vazio</p>
                    </div>
                `;
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="flex items-center gap-4 py-3 border-b">
                        <div class="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded flex items-center justify-center text-2xl">
                            ${item.image}
                        </div>
                        <div class="flex-1">
                            <h4 class="font-medium">${item.name}</h4>
                            <p class="text-blue-600 font-bold">R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">-</button>
                            <span class="w-8 text-center font-medium">${item.quantity}</span>
                            <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">+</button>
                            <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 ml-2">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `).join('');
            }
            
            // Total do carrinho
            cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
            
            // Atualizar checkout se estiver aberto
            updateCustomerCheckoutDisplay();
        }

        // Modais
        function openCartModal() {
            document.getElementById('cartModal').classList.remove('hidden');
        }

        function closeCartModal() {
            document.getElementById('cartModal').classList.add('hidden');
        }

        function openCheckoutModal() {
            if (cart.length === 0) {
                showNotification('Adicione produtos ao carrinho primeiro!', 'error');
                return;
            }
            closeCartModal();
            document.getElementById('checkoutModal').classList.remove('hidden');
        }

        function closeCheckoutModal() {
            document.getElementById('checkoutModal').classList.add('hidden');
        }

        // Checkout
        function handleCheckout(e) {
            e.preventDefault();
            
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            // Calcular desconto
            let discount = 0;
            if (customerAppliedCoupon) {
                if (customerAppliedCoupon.type === 'percentage') {
                    discount = subtotal * (customerAppliedCoupon.value / 100);
                } else {
                    discount = customerAppliedCoupon.value;
                }
            }
            
            // Taxa de entrega
            const deliveryFee = customerDeliveryType === 'delivery' ? storeSettings.deliveryFee : 0;
            const total = subtotal - discount + deliveryFee;
            
            const orderData = {
                id: Date.now(),
                customer: {
                    name: document.getElementById('customerName').value,
                    phone: document.getElementById('customerPhone').value,
                    address: customerDeliveryType === 'delivery' ? document.getElementById('customerAddress').value : 'Retirada na loja'
                },
                items: cart,
                payment: document.getElementById('paymentMethod').value,
                notes: document.getElementById('orderNotes').value,
                deliveryType: customerDeliveryType,
                coupon: customerAppliedCoupon,
                subtotal: subtotal,
                discount: discount,
                deliveryFee: deliveryFee,
                total: total,
                date: new Date().toISOString(),
                status: 'pendente'
            };
            
            // Salvar pedido
            orders.push(orderData);
            localStorage.setItem('storeOrders', JSON.stringify(orders));
            
            // Atualizar estoque
            cart.forEach(cartItem => {
                const product = products.find(p => p.id === cartItem.id);
                if (product) {
                    product.stock -= cartItem.quantity;
                }
            });
            saveProducts();
            
            // Atualizar uso do cupom
            if (customerAppliedCoupon) {
                const coupon = coupons.find(c => c.id === customerAppliedCoupon.id);
                if (coupon) {
                    coupon.usedCount++;
                    saveCoupons();
                }
            }
            
            // Enviar para WhatsApp
            sendOrderToWhatsApp(orderData);
            
            // Limpar carrinho e cupom
            cart = [];
            customerAppliedCoupon = null;
            document.getElementById('customerCouponCode').value = '';
            document.getElementById('customerAppliedCoupon').classList.add('hidden');
            
            updateCartDisplay();
            saveCartToStorage();
            closeCheckoutModal();
            
            showNotification('Pedido enviado com sucesso!', 'success');
        }

        function sendOrderToWhatsApp(orderData) {
            let message = `🛍️ *NOVO PEDIDO*\n\n`;
            message += `👤 *Cliente:* ${orderData.customer.name}\n`;
            message += `📱 *Telefone:* ${orderData.customer.phone}\n`;
            message += `📍 *Endereço:* ${orderData.customer.address}\n\n`;
            message += `🛒 *Itens:*\n`;
            
            orderData.items.forEach(item => {
                message += `• ${item.name} - Qtd: ${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
            });
            
            message += `\n💰 *Total:* R$ ${orderData.total.toFixed(2).replace('.', ',')}\n`;
            message += `💳 *Pagamento:* ${orderData.payment}\n`;
            
            if (orderData.notes) {
                message += `📝 *Observações:* ${orderData.notes}\n`;
            }
            
            const whatsappUrl = `https://wa.me/${storeSettings.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        }

        // Admin
        function openAdminLogin() {
            document.getElementById('adminLoginModal').classList.remove('hidden');
        }

        function closeAdminLogin() {
            document.getElementById('adminLoginModal').classList.add('hidden');
        }

        function handleAdminLogin(e) {
            e.preventDefault();
            
            const user = document.getElementById('adminUser').value;
            const password = document.getElementById('adminPassword').value;
            
            // Credenciais simples para demonstração
            if (user === 'admin' && password === '123456') {
                isAdminLoggedIn = true;
                closeAdminLogin();
                openAdminPanel();
                showNotification('Login realizado com sucesso!', 'success');
            } else {
                showNotification('Credenciais inválidas!', 'error');
            }
        }

        function logoutAdmin() {
            isAdminLoggedIn = false;
            document.getElementById('adminPanel').classList.add('hidden');
            showNotification('Logout realizado com sucesso!', 'success');
        }

        function openAdminPanel() {
            document.getElementById('adminPanel').classList.remove('hidden');
            showAdminSection('dashboard');
        }

        function showAdminSection(section) {
            // Ocultar todas as seções
            document.querySelectorAll('.admin-section').forEach(sec => {
                sec.classList.add('hidden');
            });
            
            // Atualizar navegação
            document.querySelectorAll('.admin-nav-item').forEach(item => {
                item.classList.remove('border-l-4', 'border-blue-500', 'bg-gray-700');
            });
            
            // Mostrar seção selecionada
            document.getElementById(section + 'Section').classList.remove('hidden');
            document.querySelector(`[data-section="${section}"]`).classList.add('border-l-4', 'border-blue-500', 'bg-gray-700');
            
            // Carregar dados específicos da seção
            switch (section) {
                case 'dashboard':
                    loadDashboard();
                    break;
                case 'banners':
                    loadAdminBanners();
                    break;
                case 'categories':
                    loadAdminCategories();
                    break;
                case 'products':
                    loadAdminProducts();
                    break;
                case 'orders':
                    loadAdminOrders();
                    break;
                case 'cart':
                    loadAdminCart();
                    break;
                case 'coupons':
                    loadAdminCoupons();
                    break;
                case 'reports':
                    loadReports();
                    break;
                case 'waiter':
                    loadWaiterSection();
                    break;
                case 'reservations':
                    loadAdminReservations();
                    break;
                case 'settings':
                    loadAdminSettings();
                    break;
            }
        }

        function loadDashboard() {
            const totalProducts = products.filter(p => p.status === 'ativo').length;
            const ordersToday = orders.filter(order => {
                const orderDate = new Date(order.date);
                const today = new Date();
                return orderDate.toDateString() === today.toDateString();
            }).length;
            const salesToday = orders.filter(order => {
                const orderDate = new Date(order.date);
                const today = new Date();
                return orderDate.toDateString() === today.toDateString();
            }).reduce((sum, order) => sum + order.total, 0);
            
            document.getElementById('totalProducts').textContent = products.length;
            document.getElementById('ordersToday').textContent = ordersToday;
            document.getElementById('salesToday').textContent = `R$ ${salesToday.toFixed(2).replace('.', ',')}`;
            document.getElementById('activeProducts').textContent = totalProducts;
            
            // Últimos pedidos
            const recentOrders = orders.slice(-5).reverse();
            const recentOrdersHtml = recentOrders.length > 0 ? recentOrders.map(order => `
                <div class="flex justify-between items-center py-2 border-b">
                    <div>
                        <p class="font-medium">${order.customer.name}</p>
                        <p class="text-sm text-gray-500">${new Date(order.date).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold">R$ ${order.total.toFixed(2).replace('.', ',')}</p>
                        <p class="text-sm text-gray-500">${order.status}</p>
                    </div>
                </div>
            `).join('') : '<p class="text-gray-500">Nenhum pedido encontrado</p>';
            
            document.getElementById('recentOrders').innerHTML = recentOrdersHtml;
        }

        function loadAdminProducts() {
            const tbody = document.getElementById('productsTableBody');
            tbody.innerHTML = products.map(product => `
                <tr>
                    <td class="px-6 py-4">
                        <div class="flex items-center">
                            <div class="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded flex items-center justify-center text-xl mr-3">
                                ${product.image}
                            </div>
                            <div>
                                <div class="font-medium">${product.name}</div>
                                <div class="text-sm text-gray-500">${product.description}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4 capitalize">${product.category}</td>
                    <td class="px-6 py-4 font-medium">R$ ${product.price.toFixed(2).replace('.', ',')}</td>
                    <td class="px-6 py-4">${product.stock}</td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 text-xs rounded-full ${product.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                            ${product.status}
                        </span>
                    </td>
                    <td class="px-6 py-4">
                        <button onclick="editProduct(${product.id})" class="text-blue-600 hover:text-blue-800 mr-3">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteProduct(${product.id})" class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        function loadAdminOrders() {
            const tbody = document.getElementById('ordersTableBody');
            tbody.innerHTML = orders.map(order => `
                <tr>
                    <td class="px-6 py-4">
                        <div class="font-medium">#${order.id.toString().slice(-6)}</div>
                        <div class="text-sm text-gray-500">${order.items.length} item(s)</div>
                    </td>
                    <td class="px-6 py-4">
                        <div class="font-medium">${order.customer.name}</div>
                        <div class="text-sm text-gray-500">${order.customer.phone}</div>
                    </td>
                    <td class="px-6 py-4">${new Date(order.date).toLocaleDateString('pt-BR')}</td>
                    <td class="px-6 py-4 font-medium">R$ ${order.total.toFixed(2).replace('.', ',')}</td>
                    <td class="px-6 py-4">
                        <select onchange="updateOrderStatus(${order.id}, this.value)" class="text-xs px-2 py-1 rounded border">
                            <option value="pendente" ${order.status === 'pendente' ? 'selected' : ''}>Pendente</option>
                            <option value="confirmado" ${order.status === 'confirmado' ? 'selected' : ''}>Confirmado</option>
                            <option value="enviado" ${order.status === 'enviado' ? 'selected' : ''}>Enviado</option>
                            <option value="entregue" ${order.status === 'entregue' ? 'selected' : ''}>Entregue</option>
                            <option value="cancelado" ${order.status === 'cancelado' ? 'selected' : ''}>Cancelado</option>
                        </select>
                    </td>
                    <td class="px-6 py-4">
                        <button onclick="viewOrder(${order.id})" class="text-blue-600 hover:text-blue-800 mr-3">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="deleteOrder(${order.id})" class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        function loadWaiterSection() {
            updateWaiterModeDisplay();
            loadWaiterSettings();
            loadWaiterOrders();
        }

        function loadWaiterSettings() {
            document.getElementById('waiterDeliveryFee').value = storeSettings.deliveryFee || 5.00;
            document.getElementById('waiterFreeShipping').value = storeSettings.freeShippingMin || 50.00;
            document.getElementById('waiterPrepTime').value = storeSettings.prepTime || 30;
            document.getElementById('waiterServiceFee').value = storeSettings.serviceFee || 10.00;
            document.getElementById('waiterRequirePhone').checked = storeSettings.requirePhone || false;
            document.getElementById('waiterAllowCoupons').checked = storeSettings.allowCoupons !== false;
            document.getElementById('waiterShowStock').checked = storeSettings.showStock || false;
        }

        function loadAdminSettings() {
            document.getElementById('storeName').value = storeSettings.name;
            document.getElementById('storeWhatsApp').value = storeSettings.whatsapp;
            document.getElementById('deliveryFee').value = storeSettings.deliveryFee;
            document.getElementById('freeShippingMin').value = storeSettings.freeShippingMin;
            document.getElementById('storeAddress').value = storeSettings.address;
            
            // Carregar configurações visuais
            if (storeSettings.logo && storeSettings.logo.url) {
                document.getElementById('logoImageUrl').value = storeSettings.logo.url;
                showLogoImagePreview(storeSettings.logo.url);
                
                // Selecionar tamanho do logo
                const logoSizeRadio = document.querySelector(`input[name="logoSize"][value="${storeSettings.logo.size}"]`);
                if (logoSizeRadio) logoSizeRadio.checked = true;
            }
            
            // Selecionar cor do sistema
            const systemColorRadio = document.querySelector(`input[name="systemColor"][value="${storeSettings.systemColor || 'blue'}"]`);
            if (systemColorRadio) systemColorRadio.checked = true;
            
            // Atualizar previews
            updateSystemColorPreview();
            updateStoreNamePreview();
        }

        // Carrinho Admin
        function loadAdminCart() {
            loadAdminProductsList();
            updateAdminCartDisplay();
            updateDeliveryFeeDisplay();
        }

        function loadAdminProductsList(searchTerm = '') {
            const filteredProducts = products.filter(product => {
                if (product.status !== 'ativo' || product.stock <= 0) return false;
                
                const matchesSearch = searchTerm === '' || 
                    product.name.toLowerCase().includes(searchTerm.toLowerCase());
                
                return matchesSearch;
            });

            const productsList = document.getElementById('adminProductsList');
            productsList.innerHTML = filteredProducts.map(product => `
                <div class="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded flex items-center justify-center text-xl">
                            ${product.image}
                        </div>
                        <div>
                            <p class="font-medium">${product.name}</p>
                            <p class="text-sm text-gray-500">Estoque: ${product.stock}</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-blue-600">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                        <button onclick="addToAdminCart(${product.id})" class="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                            Adicionar
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function handleAdminProductSearch(e) {
            const searchTerm = e.target.value;
            loadAdminProductsList(searchTerm);
        }

        function addToAdminCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product || product.stock <= 0) {
                showNotification('Produto indisponível', 'error');
                return;
            }
            
            const existingItem = adminCart.find(item => item.id === productId);
            if (existingItem) {
                if (existingItem.quantity < product.stock) {
                    existingItem.quantity++;
                } else {
                    showNotification('Estoque insuficiente', 'error');
                    return;
                }
            } else {
                adminCart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    image: product.image
                });
            }
            
            updateAdminCartDisplay();
            showNotification('Produto adicionado!', 'success');
        }

        function removeFromAdminCart(productId) {
            adminCart = adminCart.filter(item => item.id !== productId);
            updateAdminCartDisplay();
        }

        function updateAdminCartQuantity(productId, newQuantity) {
            const item = adminCart.find(item => item.id === productId);
            const product = products.find(p => p.id === productId);
            
            if (newQuantity <= 0) {
                removeFromAdminCart(productId);
                return;
            }
            
            if (newQuantity > product.stock) {
                showNotification('Estoque insuficiente', 'error');
                return;
            }
            
            if (item) {
                item.quantity = newQuantity;
                updateAdminCartDisplay();
            }
        }

        function updateAdminCartDisplay() {
            const cartItems = document.getElementById('adminCartItems');
            const subtotalEl = document.getElementById('adminSubtotal');
            const discountEl = document.getElementById('adminDiscount');
            const deliveryFeeEl = document.getElementById('adminDeliveryFee');
            const totalEl = document.getElementById('adminTotal');
            const checkoutBtn = document.getElementById('adminCheckoutBtn');
            
            const subtotal = adminCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            // Calcular desconto
            let discount = 0;
            if (appliedCoupon) {
                if (appliedCoupon.type === 'percentage') {
                    discount = subtotal * (appliedCoupon.value / 100);
                } else {
                    discount = appliedCoupon.value;
                }
            }
            
            // Taxa de entrega
            const deliveryFee = deliveryType === 'delivery' ? storeSettings.deliveryFee : 0;
            const total = subtotal - discount + deliveryFee;
            
            // Atualizar itens
            if (adminCart.length === 0) {
                cartItems.innerHTML = '<p class="text-gray-500 text-center py-4">Carrinho vazio</p>';
                checkoutBtn.disabled = true;
            } else {
                cartItems.innerHTML = adminCart.map(item => `
                    <div class="flex items-center gap-3 p-2 border rounded">
                        <div class="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded flex items-center justify-center text-lg">
                            ${item.image}
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-sm">${item.name}</p>
                            <p class="text-blue-600 font-bold text-sm">R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                        </div>
                        <div class="flex items-center gap-1">
                            <button onclick="updateAdminCartQuantity(${item.id}, ${item.quantity - 1})" class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs hover:bg-gray-300">-</button>
                            <span class="w-6 text-center text-xs font-medium">${item.quantity}</span>
                            <button onclick="updateAdminCartQuantity(${item.id}, ${item.quantity + 1})" class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs hover:bg-gray-300">+</button>
                            <button onclick="removeFromAdminCart(${item.id})" class="text-red-500 hover:text-red-700 ml-1 text-xs">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `).join('');
                checkoutBtn.disabled = false;
            }
            
            // Atualizar valores
            subtotalEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
            discountEl.textContent = `-R$ ${discount.toFixed(2).replace('.', ',')}`;
            deliveryFeeEl.textContent = `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`;
            totalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
            
            // Mostrar/ocultar linha de desconto
            const discountRow = document.getElementById('discountRow');
            if (discount > 0) {
                discountRow.style.display = 'flex';
            } else {
                discountRow.style.display = 'none';
            }
            
            // Mostrar/ocultar linha de entrega
            const deliveryRow = document.getElementById('deliveryRow');
            if (deliveryType === 'delivery') {
                deliveryRow.style.display = 'flex';
            } else {
                deliveryRow.style.display = 'none';
            }
        }

        function clearAdminCart() {
            if (confirm('Tem certeza que deseja limpar o carrinho?')) {
                adminCart = [];
                appliedCoupon = null;
                document.getElementById('adminCouponCode').value = '';
                document.getElementById('appliedCoupon').classList.add('hidden');
                updateAdminCartDisplay();
                showNotification('Carrinho limpo!', 'success');
            }
        }

        function handleDeliveryTypeChange(e) {
            deliveryType = e.target.value;
            updateAdminCartDisplay();
            
            // Atualizar modal de checkout
            const addressField = document.getElementById('adminAddressField');
            const deliveryRowCheckout = document.getElementById('adminCheckoutDeliveryRow');
            const deliveryFeeCheckout = document.getElementById('adminCheckoutDeliveryFee');
            
            if (deliveryType === 'pickup') {
                addressField.style.display = 'none';
                document.getElementById('adminCustomerAddress').required = false;
                deliveryRowCheckout.style.display = 'none';
            } else {
                addressField.style.display = 'block';
                document.getElementById('adminCustomerAddress').required = true;
                deliveryRowCheckout.style.display = 'flex';
                deliveryFeeCheckout.textContent = `R$ ${storeSettings.deliveryFee.toFixed(2).replace('.', ',')}`;
            }
        }

        function updateDeliveryFeeDisplay() {
            document.getElementById('deliveryFeeDisplay').textContent = storeSettings.deliveryFee.toFixed(2).replace('.', ',');
        }

        // Cupons
        function applyCoupon() {
            const couponCode = document.getElementById('adminCouponCode').value.trim().toUpperCase();
            
            if (!couponCode) {
                showNotification('Digite um código de cupom', 'error');
                return;
            }
            
            const coupon = coupons.find(c => 
                c.code.toUpperCase() === couponCode && 
                c.status === 'ativo'
            );
            
            if (!coupon) {
                showNotification('Cupom inválido ou inativo', 'error');
                return;
            }
            
            // Verificar validade
            if (coupon.expiry && new Date(coupon.expiry) < new Date()) {
                showNotification('Cupom expirado', 'error');
                return;
            }
            
            // Verificar limite de uso
            if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
                showNotification('Cupom esgotado', 'error');
                return;
            }
            
            // Verificar valor mínimo
            const subtotal = adminCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            if (coupon.minValue && subtotal < coupon.minValue) {
                showNotification(`Valor mínimo de R$ ${coupon.minValue.toFixed(2).replace('.', ',')} não atingido`, 'error');
                return;
            }
            
            appliedCoupon = coupon;
            
            // Mostrar cupom aplicado
            const appliedCouponEl = document.getElementById('appliedCoupon');
            appliedCouponEl.innerHTML = `
                <div class="flex justify-between items-center">
                    <span>Cupom ${coupon.code} aplicado!</span>
                    <button onclick="removeCoupon()" class="text-red-600 hover:text-red-800">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            appliedCouponEl.classList.remove('hidden');
            
            updateAdminCartDisplay();
            showNotification('Cupom aplicado com sucesso!', 'success');
        }

        function removeCoupon() {
            appliedCoupon = null;
            document.getElementById('adminCouponCode').value = '';
            document.getElementById('appliedCoupon').classList.add('hidden');
            updateAdminCartDisplay();
            showNotification('Cupom removido', 'success');
        }

        // Checkout Admin
        function openAdminCheckoutModal() {
            if (adminCart.length === 0) {
                showNotification('Adicione produtos ao carrinho primeiro!', 'error');
                return;
            }
            
            // Atualizar valores no modal
            const subtotal = adminCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            let discount = 0;
            if (appliedCoupon) {
                if (appliedCoupon.type === 'percentage') {
                    discount = subtotal * (appliedCoupon.value / 100);
                } else {
                    discount = appliedCoupon.value;
                }
            }
            const deliveryFee = deliveryType === 'delivery' ? storeSettings.deliveryFee : 0;
            const total = subtotal - discount + deliveryFee;
            
            document.getElementById('adminCheckoutSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
            document.getElementById('adminCheckoutDiscount').textContent = `-R$ ${discount.toFixed(2).replace('.', ',')}`;
            document.getElementById('adminCheckoutDeliveryFee').textContent = `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`;
            document.getElementById('adminCheckoutTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
            
            // Mostrar/ocultar linhas
            const discountRow = document.getElementById('adminCheckoutDiscountRow');
            const deliveryRow = document.getElementById('adminCheckoutDeliveryRow');
            
            if (discount > 0) {
                discountRow.style.display = 'flex';
            } else {
                discountRow.style.display = 'none';
            }
            
            if (deliveryType === 'delivery') {
                deliveryRow.style.display = 'flex';
            } else {
                deliveryRow.style.display = 'none';
            }
            
            document.getElementById('adminCheckoutModal').classList.remove('hidden');
        }

        function closeAdminCheckoutModal() {
            document.getElementById('adminCheckoutModal').classList.add('hidden');
        }

        function handleAdminCheckout(e) {
            e.preventDefault();
            
            const subtotal = adminCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            let discount = 0;
            if (appliedCoupon) {
                if (appliedCoupon.type === 'percentage') {
                    discount = subtotal * (appliedCoupon.value / 100);
                } else {
                    discount = appliedCoupon.value;
                }
            }
            const deliveryFee = deliveryType === 'delivery' ? storeSettings.deliveryFee : 0;
            const total = subtotal - discount + deliveryFee;
            
            const orderData = {
                id: Date.now(),
                customer: {
                    name: document.getElementById('adminCustomerName').value,
                    phone: document.getElementById('adminCustomerPhone').value,
                    address: deliveryType === 'delivery' ? document.getElementById('adminCustomerAddress').value : 'Retirada na loja'
                },
                items: adminCart,
                payment: document.getElementById('adminPaymentMethod').value,
                notes: document.getElementById('adminOrderNotes').value,
                deliveryType: deliveryType,
                coupon: appliedCoupon,
                subtotal: subtotal,
                discount: discount,
                deliveryFee: deliveryFee,
                total: total,
                date: new Date().toISOString(),
                status: 'confirmado'
            };
            
            // Salvar pedido
            orders.push(orderData);
            localStorage.setItem('storeOrders', JSON.stringify(orders));
            
            // Atualizar estoque
            adminCart.forEach(cartItem => {
                const product = products.find(p => p.id === cartItem.id);
                if (product) {
                    product.stock -= cartItem.quantity;
                }
            });
            saveProducts();
            
            // Atualizar uso do cupom
            if (appliedCoupon) {
                const coupon = coupons.find(c => c.id === appliedCoupon.id);
                if (coupon) {
                    coupon.usedCount++;
                    saveCoupons();
                }
            }
            
            // Limpar carrinho
            adminCart = [];
            appliedCoupon = null;
            document.getElementById('adminCouponCode').value = '';
            document.getElementById('appliedCoupon').classList.add('hidden');
            
            updateAdminCartDisplay();
            loadAdminProductsList();
            closeAdminCheckoutModal();
            
            // Limpar formulário
            document.getElementById('adminCheckoutForm').reset();
            
            showNotification('Pedido criado com sucesso!', 'success');
        }

        // Categorias Admin
        function loadAdminCategories() {
            const tbody = document.getElementById('categoriesTableBody');
            tbody.innerHTML = categories.map(category => {
                const productCount = products.filter(p => p.category === category.name.toLowerCase()).length;
                return `
                    <tr>
                        <td class="px-6 py-4">
                            <div class="flex items-center">
                                <i class="${category.icon} text-xl mr-3 text-blue-600"></i>
                                <span class="font-medium">${category.name}</span>
                            </div>
                        </td>
                        <td class="px-6 py-4">
                            <i class="${category.icon} text-xl text-gray-600"></i>
                        </td>
                        <td class="px-6 py-4">${productCount} produto(s)</td>
                        <td class="px-6 py-4">
                            <span class="px-2 py-1 text-xs rounded-full ${category.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                                ${category.status}
                            </span>
                        </td>
                        <td class="px-6 py-4">
                            <button onclick="editCategory(${category.id})" class="text-blue-600 hover:text-blue-800 mr-3">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="deleteCategory(${category.id})" class="text-red-600 hover:text-red-800">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function openCategoryModal(categoryId = null) {
            editingCategoryId = categoryId;
            const modal = document.getElementById('categoryModal');
            const title = document.getElementById('categoryModalTitle');
            
            if (categoryId) {
                title.textContent = 'Editar Categoria';
                const category = categories.find(c => c.id === categoryId);
                fillCategoryForm(category);
            } else {
                title.textContent = 'Adicionar Categoria';
                clearCategoryForm();
            }
            
            modal.classList.remove('hidden');
        }

        function closeCategoryModal() {
            document.getElementById('categoryModal').classList.add('hidden');
            editingCategoryId = null;
        }

        function fillCategoryForm(category) {
            document.getElementById('categoryName').value = category.name;
            document.getElementById('categoryIcon').value = category.icon;
            document.getElementById('categoryStatus').value = category.status;
            
            // Preencher configurações de campos
            const fields = category.fields || {};
            document.getElementById('categoryEnableSize').checked = fields.enableSize || false;
            document.getElementById('categoryEnableWeight').checked = fields.enableWeight || false;
            document.getElementById('categoryEnableLength').checked = fields.enableLength || false;
            document.getElementById('categoryEnableColor').checked = fields.enableColor || false;
            document.getElementById('categoryEnableImage').checked = fields.enableImage !== false;
            document.getElementById('categoryEnableReservation').checked = fields.enableReservation || false;
            
            // Configurações de reserva
            if (fields.enableReservation && fields.reservationSettings) {
                const settings = fields.reservationSettings;
                document.getElementById('categoryMinCapacity').value = settings.minCapacity || 1;
                document.getElementById('categoryMaxCapacity').value = settings.maxCapacity || 10;
                document.getElementById('categoryOpenTime').value = settings.openTime || '08:00';
                document.getElementById('categoryCloseTime').value = settings.closeTime || '22:00';
                document.getElementById('categoryRequireAdvance').checked = settings.requireAdvance || false;
                document.getElementById('categoryAdvanceTime').value = settings.advanceTime || 24;
                
                // Tipos de evento
                if (settings.eventTypes) {
                    document.querySelectorAll('input[name="categoryEventTypes"]').forEach(checkbox => {
                        checkbox.checked = settings.eventTypes.includes(checkbox.value);
                    });
                }
                
                if (settings.customEventTypes) {
                    document.getElementById('categoryCustomEventTypes').value = settings.customEventTypes.join(', ');
                }
            }
            
            // Mostrar/ocultar configurações
            toggleReservationSettings();
            toggleAdvanceTimeSettings();
        }

        function clearCategoryForm() {
            document.getElementById('categoryForm').reset();
            document.getElementById('categoryStatus').value = 'ativo';
            
            // Limpar configurações de campos
            document.getElementById('categoryEnableSize').checked = false;
            document.getElementById('categoryEnableWeight').checked = false;
            document.getElementById('categoryEnableLength').checked = false;
            document.getElementById('categoryEnableColor').checked = false;
            document.getElementById('categoryEnableImage').checked = true;
            document.getElementById('categoryEnableReservation').checked = false;
            
            // Limpar configurações de reserva
            document.getElementById('categoryMinCapacity').value = 1;
            document.getElementById('categoryMaxCapacity').value = 10;
            document.getElementById('categoryOpenTime').value = '08:00';
            document.getElementById('categoryCloseTime').value = '22:00';
            document.getElementById('categoryRequireAdvance').checked = false;
            document.getElementById('categoryAdvanceTime').value = 24;
            document.getElementById('categoryCustomEventTypes').value = '';
            
            // Desmarcar tipos de evento
            document.querySelectorAll('input[name="categoryEventTypes"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            
            // Ocultar configurações
            document.getElementById('reservationSettings').classList.add('hidden');
            document.getElementById('advanceTimeSettings').classList.add('hidden');
        }

        function handleCategorySave(e) {
            e.preventDefault();
            
            // Coletar tipos de evento selecionados
            const selectedEventTypes = Array.from(document.querySelectorAll('input[name="categoryEventTypes"]:checked'))
                .map(checkbox => checkbox.value);
            const customEventTypes = document.getElementById('categoryCustomEventTypes').value
                .split(',').map(type => type.trim()).filter(type => type);
            const allEventTypes = [...selectedEventTypes, ...customEventTypes];
            
            const categoryData = {
                name: document.getElementById('categoryName').value,
                icon: document.getElementById('categoryIcon').value,
                status: document.getElementById('categoryStatus').value,
                fields: {
                    enableSize: document.getElementById('categoryEnableSize').checked,
                    enableWeight: document.getElementById('categoryEnableWeight').checked,
                    enableLength: document.getElementById('categoryEnableLength').checked,
                    enableColor: document.getElementById('categoryEnableColor').checked,
                    enableImage: document.getElementById('categoryEnableImage').checked,
                    enableReservation: document.getElementById('categoryEnableReservation').checked
                }
            };
            
            // Adicionar configurações de reserva se habilitado
            if (categoryData.fields.enableReservation) {
                categoryData.fields.reservationSettings = {
                    minCapacity: parseInt(document.getElementById('categoryMinCapacity').value),
                    maxCapacity: parseInt(document.getElementById('categoryMaxCapacity').value),
                    openTime: document.getElementById('categoryOpenTime').value,
                    closeTime: document.getElementById('categoryCloseTime').value,
                    requireAdvance: document.getElementById('categoryRequireAdvance').checked,
                    advanceTime: parseInt(document.getElementById('categoryAdvanceTime').value),
                    eventTypes: allEventTypes
                };
            }
            
            if (editingCategoryId) {
                // Editar categoria existente
                const index = categories.findIndex(c => c.id === editingCategoryId);
                categories[index] = { ...categories[index], ...categoryData };
                showNotification('Categoria atualizada com sucesso!', 'success');
            } else {
                // Adicionar nova categoria
                categoryData.id = Date.now();
                categories.push(categoryData);
                showNotification('Categoria adicionada com sucesso!', 'success');
            }
            
            saveCategories();
            loadAdminCategories();
            updateProductCategoryOptions();
            closeCategoryModal();
        }

        function editCategory(categoryId) {
            openCategoryModal(categoryId);
        }

        function deleteCategory(categoryId) {
            const category = categories.find(c => c.id === categoryId);
            const productCount = products.filter(p => p.category === category.name.toLowerCase()).length;
            
            if (productCount > 0) {
                showNotification('Não é possível excluir categoria com produtos!', 'error');
                return;
            }
            
            if (confirm('Tem certeza que deseja excluir esta categoria?')) {
                categories = categories.filter(c => c.id !== categoryId);
                saveCategories();
                loadAdminCategories();
                updateProductCategoryOptions();
                showNotification('Categoria excluída com sucesso!', 'success');
            }
        }

        function updateProductCategoryOptions() {
            const categorySelect = document.getElementById('productCategory');
            const reportCategorySelect = document.getElementById('reportCategory');
            
            // Atualizar select de produtos
            categorySelect.innerHTML = '<option value="">Selecione...</option>' +
                categories.filter(c => c.status === 'ativo').map(category => 
                    `<option value="${category.name.toLowerCase()}">${category.name}</option>`
                ).join('');
            
            // Atualizar select de relatórios
            if (reportCategorySelect) {
                reportCategorySelect.innerHTML = '<option value="">Todas</option>' +
                    categories.filter(c => c.status === 'ativo').map(category => 
                        `<option value="${category.name.toLowerCase()}">${category.name}</option>`
                    ).join('');
            }
        }

        function saveCategories() {
            localStorage.setItem('storeCategories', JSON.stringify(categories));
        }

        // Produtos Admin
        function openProductModal(productId = null) {
            editingProductId = productId;
            const modal = document.getElementById('productModal');
            const title = document.getElementById('productModalTitle');
            
            if (productId) {
                title.textContent = 'Editar Produto';
                const product = products.find(p => p.id === productId);
                fillProductForm(product);
            } else {
                title.textContent = 'Adicionar Produto';
                clearProductForm();
            }
            
            modal.classList.remove('hidden');
        }

        function closeProductModal() {
            document.getElementById('productModal').classList.add('hidden');
            editingProductId = null;
        }

        function fillProductForm(product) {
            document.getElementById('productName').value = product.name;
            document.getElementById('productCategory').value = product.category;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productOriginalPrice').value = product.originalPrice || '';
            document.getElementById('productStock').value = product.stock;
            document.getElementById('productDescription').value = product.description;
            document.getElementById('productFeatured').checked = product.featured || false;
            document.getElementById('productOnSale').checked = product.onSale || false;
            document.getElementById('productStatus').value = product.status;
            
            // Mostrar campos baseado na categoria
            handleProductCategoryChange();
            
            // Preencher campos específicos
            if (product.sizes && product.sizes.length > 0) {
                // Marcar tamanhos padrão
                document.querySelectorAll('input[name="productSizes"]').forEach(checkbox => {
                    checkbox.checked = product.sizes.includes(checkbox.value);
                });
                
                // Tamanhos customizados
                const customSizes = product.sizes.filter(size => 
                    !['PP', 'P', 'M', 'G', 'GG', 'XG', 'XXG'].includes(size)
                );
                document.getElementById('productCustomSizes').value = customSizes.join(', ');
            }
            
            if (product.colors && product.colors.length > 0) {
                // Marcar cores padrão
                document.querySelectorAll('input[name="productColors"]').forEach(checkbox => {
                    checkbox.checked = product.colors.includes(checkbox.value);
                });
                
                // Cores customizadas
                const customColors = product.colors.filter(color => 
                    !['Branco', 'Preto', 'Azul', 'Vermelho', 'Verde', 'Amarelo', 'Rosa', 'Cinza', 'Marrom'].includes(color)
                );
                document.getElementById('productCustomColors').value = customColors.join(', ');
            }
            
            if (product.weight) {
                document.getElementById('productWeight').value = product.weight;
            }
            
            if (product.length) {
                document.getElementById('productLength').value = product.length;
            }
            
            // Imagem
            if (product.imageUrl) {
                document.getElementById('productImageUrl').value = product.imageUrl;
                showProductImagePreview(product.imageUrl);
            } else if (product.image && product.image !== getRandomEmoji()) {
                // Se não é emoji padrão, pode ser uma imagem base64
                showProductImagePreview(product.image);
            }
        }

        function clearProductForm() {
            document.getElementById('productForm').reset();
            document.getElementById('productStatus').value = 'ativo';
            document.getElementById('productFeatured').checked = false;
            document.getElementById('productOnSale').checked = false;
            
            // Limpar campos específicos
            document.querySelectorAll('input[name="productSizes"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            document.querySelectorAll('input[name="productColors"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            
            // Ocultar todos os campos condicionais
            toggleProductField('productSizeField', false);
            toggleProductField('productWeightField', false);
            toggleProductField('productLengthField', false);
            toggleProductField('productColorField', false);
            toggleProductField('productImageField', true);
            
            // Limpar preview de imagem
            hideProductImagePreview();
        }

        function handleProductSave(e) {
            e.preventDefault();
            
            // Coletar tamanhos
            const selectedSizes = Array.from(document.querySelectorAll('input[name="productSizes"]:checked'))
                .map(checkbox => checkbox.value);
            const customSizes = document.getElementById('productCustomSizes').value
                .split(',').map(s => s.trim()).filter(s => s);
            const allSizes = [...selectedSizes, ...customSizes];
            
            // Coletar cores
            const selectedColors = Array.from(document.querySelectorAll('input[name="productColors"]:checked'))
                .map(checkbox => checkbox.value);
            const customColors = document.getElementById('productCustomColors').value
                .split(',').map(c => c.trim()).filter(c => c);
            const allColors = [...selectedColors, ...customColors];
            
            // Determinar imagem
            let productImage = getRandomEmoji();
            let imageUrl = '';
            
            const fileInput = document.getElementById('productImageFile');
            const urlInput = document.getElementById('productImageUrl');
            
            if (fileInput.files[0]) {
                // Usar arquivo carregado (base64)
                const reader = new FileReader();
                reader.onload = function(e) {
                    saveProductWithImage(e.target.result, '');
                };
                reader.readAsDataURL(fileInput.files[0]);
                return; // Sair da função, continuar no callback
            } else if (urlInput.value.trim()) {
                // Usar URL
                productImage = getRandomEmoji(); // Fallback
                imageUrl = urlInput.value.trim();
            }
            
            saveProductWithImage(productImage, imageUrl);
            
            function saveProductWithImage(image, url) {
                const productData = {
                    name: document.getElementById('productName').value,
                    category: document.getElementById('productCategory').value,
                    price: parseFloat(document.getElementById('productPrice').value),
                    originalPrice: parseFloat(document.getElementById('productOriginalPrice').value) || null,
                    stock: parseInt(document.getElementById('productStock').value),
                    description: document.getElementById('productDescription').value,
                    featured: document.getElementById('productFeatured').checked,
                    onSale: document.getElementById('productOnSale').checked,
                    status: document.getElementById('productStatus').value,
                    image: image,
                    imageUrl: url,
                    sizes: allSizes,
                    colors: allColors,
                    weight: parseFloat(document.getElementById('productWeight').value) || null,
                    length: parseFloat(document.getElementById('productLength').value) || null
                };
                
                if (editingProductId) {
                    // Editar produto existente
                    const index = products.findIndex(p => p.id === editingProductId);
                    products[index] = { ...products[index], ...productData };
                    showNotification('Produto atualizado com sucesso!', 'success');
                } else {
                    // Adicionar novo produto
                    productData.id = Date.now();
                    products.push(productData);
                    showNotification('Produto adicionado com sucesso!', 'success');
                }
                
                saveProducts();
                loadAdminProducts();
                loadFeaturedProducts();
                loadOfferProducts();
                loadProducts();
                closeProductModal();
            }
        }

        function editProduct(productId) {
            openProductModal(productId);
        }

        function deleteProduct(productId) {
            if (confirm('Tem certeza que deseja excluir este produto?')) {
                products = products.filter(p => p.id !== productId);
                saveProducts();
                loadAdminProducts();
                loadProducts();
                showNotification('Produto excluído com sucesso!', 'success');
            }
        }

        function getRandomEmoji() {
            const emojis = ['📱', '👕', '☕', '👟', '💻', '🎧', '📚', '🏠', '🚗', '⌚', '🎮', '📷'];
            return emojis[Math.floor(Math.random() * emojis.length)];
        }

        // Funções para gerenciar campos de produto
        function handleProductCategoryChange() {
            const categoryName = document.getElementById('productCategory').value;
            const category = categories.find(c => c.name.toLowerCase() === categoryName);
            
            if (category && category.fields) {
                // Mostrar/ocultar campos baseado na configuração da categoria
                toggleProductField('productSizeField', category.fields.enableSize);
                toggleProductField('productWeightField', category.fields.enableWeight);
                toggleProductField('productLengthField', category.fields.enableLength);
                toggleProductField('productColorField', category.fields.enableColor);
                toggleProductField('productImageField', category.fields.enableImage);
            } else {
                // Ocultar todos os campos se categoria não encontrada
                toggleProductField('productSizeField', false);
                toggleProductField('productWeightField', false);
                toggleProductField('productLengthField', false);
                toggleProductField('productColorField', false);
                toggleProductField('productImageField', true); // Imagem sempre visível por padrão
            }
        }

        function toggleProductField(fieldId, show) {
            const field = document.getElementById(fieldId);
            if (field) {
                if (show) {
                    field.classList.remove('hidden');
                } else {
                    field.classList.add('hidden');
                }
            }
        }

        function handleProductImageFile(e) {
            const file = e.target.files[0];
            if (file) {
                // Verificar tamanho do arquivo (máx 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    showNotification('Arquivo muito grande! Máximo 5MB.', 'error');
                    e.target.value = '';
                    return;
                }
                
                // Verificar tipo do arquivo
                const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
                if (!allowedTypes.includes(file.type)) {
                    showNotification('Formato não suportado! Use JPG, JPEG, PNG ou WEBP.', 'error');
                    e.target.value = '';
                    return;
                }
                
                // Criar preview
                const reader = new FileReader();
                reader.onload = function(e) {
                    showProductImagePreview(e.target.result);
                    // Limpar URL se arquivo foi selecionado
                    document.getElementById('productImageUrl').value = '';
                };
                reader.readAsDataURL(file);
            }
        }

        function handleProductImageUrl(e) {
            const url = e.target.value.trim();
            if (url) {
                // Verificar se é uma URL válida
                try {
                    new URL(url);
                    showProductImagePreview(url);
                    // Limpar arquivo se URL foi inserida
                    document.getElementById('productImageFile').value = '';
                } catch {
                    hideProductImagePreview();
                }
            } else {
                hideProductImagePreview();
            }
        }

        function showProductImagePreview(src) {
            const preview = document.getElementById('productImagePreview');
            const img = document.getElementById('productImagePreviewImg');
            
            img.src = src;
            img.onerror = function() {
                showNotification('Erro ao carregar imagem!', 'error');
                hideProductImagePreview();
            };
            
            preview.classList.remove('hidden');
        }

        function hideProductImagePreview() {
            const preview = document.getElementById('productImagePreview');
            preview.classList.add('hidden');
        }

        function removeProductImagePreview() {
            document.getElementById('productImageFile').value = '';
            document.getElementById('productImageUrl').value = '';
            hideProductImagePreview();
        }

        // Pedidos Admin
        function updateOrderStatus(orderId, newStatus) {
            const order = orders.find(o => o.id === orderId);
            if (order) {
                order.status = newStatus;
                localStorage.setItem('storeOrders', JSON.stringify(orders));
                showNotification('Status do pedido atualizado!', 'success');
            }
        }

        function viewOrder(orderId) {
            const order = orders.find(o => o.id === orderId);
            if (order) {
                alert(`Pedido #${order.id.toString().slice(-6)}\n\nCliente: ${order.customer.name}\nTelefone: ${order.customer.phone}\nEndereço: ${order.customer.address}\n\nItens:\n${order.items.map(item => `• ${item.name} (${item.quantity}x) - R$ ${(item.price * item.quantity).toFixed(2)}`).join('\n')}\n\nTotal: R$ ${order.total.toFixed(2)}\nStatus: ${order.status}`);
            }
        }

        function deleteOrder(orderId) {
            if (confirm('Tem certeza que deseja excluir este pedido?')) {
                orders = orders.filter(o => o.id !== orderId);
                localStorage.setItem('storeOrders', JSON.stringify(orders));
                loadAdminOrders();
                showNotification('Pedido excluído com sucesso!', 'success');
            }
        }

        // Relatórios
        function loadReports() {
            // Definir datas padrão (últimos 30 dias)
            const endDate = new Date();
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - 30);
            
            document.getElementById('reportStartDate').value = startDate.toISOString().split('T')[0];
            document.getElementById('reportEndDate').value = endDate.toISOString().split('T')[0];
            
            updateProductCategoryOptions();
            generateReport();
        }

        function generateReport() {
            const startDate = new Date(document.getElementById('reportStartDate').value);
            const endDate = new Date(document.getElementById('reportEndDate').value);
            const selectedCategory = document.getElementById('reportCategory').value;
            
            // Filtrar pedidos por data
            const filteredOrders = orders.filter(order => {
                const orderDate = new Date(order.date);
                const matchesDate = orderDate >= startDate && orderDate <= endDate;
                
                if (!selectedCategory) return matchesDate;
                
                // Verificar se algum produto do pedido pertence à categoria selecionada
                const hasCategory = order.items.some(item => {
                    const product = products.find(p => p.id === item.id);
                    return product && product.category === selectedCategory;
                });
                
                return matchesDate && hasCategory;
            });
            
            // Calcular métricas
            const totalSales = filteredOrders.reduce((sum, order) => sum + order.total, 0);
            const totalOrders = filteredOrders.length;
            const totalProducts = filteredOrders.reduce((sum, order) => 
                sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
            const avgTicket = totalOrders > 0 ? totalSales / totalOrders : 0;
            
            // Atualizar cards de resumo
            document.getElementById('reportTotalSales').textContent = `R$ ${totalSales.toFixed(2).replace('.', ',')}`;
            document.getElementById('reportTotalOrders').textContent = totalOrders;
            document.getElementById('reportTotalProducts').textContent = totalProducts;
            document.getElementById('reportAvgTicket').textContent = `R$ ${avgTicket.toFixed(2).replace('.', ',')}`;
            
            // Gerar relatório de produtos mais vendidos
            generateTopProductsReport(filteredOrders);
            
            // Gerar relatório de vendas por categoria
            generateCategorySalesReport(filteredOrders);
            
            // Gerar relatório detalhado
            generateDetailedReport(filteredOrders);
        }

        function generateTopProductsReport(filteredOrders) {
            const productSales = {};
            
            filteredOrders.forEach(order => {
                order.items.forEach(item => {
                    if (!productSales[item.id]) {
                        productSales[item.id] = {
                            name: item.name,
                            quantity: 0,
                            revenue: 0
                        };
                    }
                    productSales[item.id].quantity += item.quantity;
                    productSales[item.id].revenue += item.price * item.quantity;
                });
            });
            
            const topProducts = Object.values(productSales)
                .sort((a, b) => b.quantity - a.quantity)
                .slice(0, 5);
            
            const topProductsHtml = topProducts.length > 0 ? topProducts.map((product, index) => `
                <div class="flex justify-between items-center py-2 ${index < topProducts.length - 1 ? 'border-b' : ''}">
                    <div>
                        <p class="font-medium">${product.name}</p>
                        <p class="text-sm text-gray-500">${product.quantity} unidades vendidas</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-green-600">R$ ${product.revenue.toFixed(2).replace('.', ',')}</p>
                    </div>
                </div>
            `).join('') : '<p class="text-gray-500">Nenhum dado encontrado</p>';
            
            document.getElementById('topProductsReport').innerHTML = topProductsHtml;
        }

        function generateCategorySalesReport(filteredOrders) {
            const categorySales = {};
            
            filteredOrders.forEach(order => {
                order.items.forEach(item => {
                    const product = products.find(p => p.id === item.id);
                    if (product) {
                        const categoryName = categories.find(c => c.name.toLowerCase() === product.category)?.name || 'Outros';
                        
                        if (!categorySales[categoryName]) {
                            categorySales[categoryName] = {
                                quantity: 0,
                                revenue: 0
                            };
                        }
                        categorySales[categoryName].quantity += item.quantity;
                        categorySales[categoryName].revenue += item.price * item.quantity;
                    }
                });
            });
            
            const categoryData = Object.entries(categorySales)
                .sort((a, b) => b[1].revenue - a[1].revenue);
            
            const categorySalesHtml = categoryData.length > 0 ? categoryData.map(([category, data], index) => `
                <div class="flex justify-between items-center py-2 ${index < categoryData.length - 1 ? 'border-b' : ''}">
                    <div>
                        <p class="font-medium">${category}</p>
                        <p class="text-sm text-gray-500">${data.quantity} produtos vendidos</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-blue-600">R$ ${data.revenue.toFixed(2).replace('.', ',')}</p>
                    </div>
                </div>
            `).join('') : '<p class="text-gray-500">Nenhum dado encontrado</p>';
            
            document.getElementById('categorySalesReport').innerHTML = categorySalesHtml;
        }

        function generateDetailedReport(filteredOrders) {
            const detailedHtml = filteredOrders.map(order => `
                <tr>
                    <td class="px-4 py-3">${new Date(order.date).toLocaleDateString('pt-BR')}</td>
                    <td class="px-4 py-3">#${order.id.toString().slice(-6)}</td>
                    <td class="px-4 py-3">
                        <div class="font-medium">${order.customer.name}</div>
                        <div class="text-sm text-gray-500">${order.customer.phone}</div>
                    </td>
                    <td class="px-4 py-3">
                        <div class="text-sm">
                            ${order.items.map(item => `${item.name} (${item.quantity}x)`).join('<br>')}
                        </div>
                    </td>
                    <td class="px-4 py-3 font-medium">R$ ${order.total.toFixed(2).replace('.', ',')}</td>
                    <td class="px-4 py-3">
                        <span class="px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}">
                            ${order.status}
                        </span>
                    </td>
                </tr>
            `).join('');
            
            document.getElementById('detailedReportBody').innerHTML = detailedHtml || 
                '<tr><td colspan="6" class="px-4 py-8 text-center text-gray-500">Nenhum pedido encontrado no período selecionado</td></tr>';
        }

        function getStatusColor(status) {
            const colors = {
                'pendente': 'bg-yellow-100 text-yellow-800',
                'confirmado': 'bg-blue-100 text-blue-800',
                'enviado': 'bg-purple-100 text-purple-800',
                'entregue': 'bg-green-100 text-green-800',
                'cancelado': 'bg-red-100 text-red-800'
            };
            return colors[status] || 'bg-gray-100 text-gray-800';
        }

        function exportReport() {
            const startDate = document.getElementById('reportStartDate').value;
            const endDate = document.getElementById('reportEndDate').value;
            const selectedCategory = document.getElementById('reportCategory').value;
            
            const filteredOrders = orders.filter(order => {
                const orderDate = new Date(order.date);
                const matchesDate = orderDate >= new Date(startDate) && orderDate <= new Date(endDate);
                
                if (!selectedCategory) return matchesDate;
                
                const hasCategory = order.items.some(item => {
                    const product = products.find(p => p.id === item.id);
                    return product && product.category === selectedCategory;
                });
                
                return matchesDate && hasCategory;
            });
            
            // Criar CSV
            let csv = 'Data,Pedido,Cliente,Telefone,Produtos,Total,Status\n';
            
            filteredOrders.forEach(order => {
                const products = order.items.map(item => `${item.name} (${item.quantity}x)`).join('; ');
                csv += `${new Date(order.date).toLocaleDateString('pt-BR')},#${order.id.toString().slice(-6)},${order.customer.name},${order.customer.phone},"${products}",R$ ${order.total.toFixed(2).replace('.', ',')},${order.status}\n`;
            });
            
            // Download do arquivo
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `relatorio_vendas_${startDate}_${endDate}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            showNotification('Relatório exportado com sucesso!', 'success');
        }

        // Configurações Admin
        function handleSettingsSave(e) {
            e.preventDefault();
            
            storeSettings = {
                name: document.getElementById('storeName').value,
                whatsapp: document.getElementById('storeWhatsApp').value,
                deliveryFee: parseFloat(document.getElementById('deliveryFee').value),
                freeShippingMin: parseFloat(document.getElementById('freeShippingMin').value),
                address: document.getElementById('storeAddress').value
            };
            
            localStorage.setItem('storeSettings', JSON.stringify(storeSettings));
            showNotification('Configurações salvas com sucesso!', 'success');
        }

        // Utilitários
        function saveProducts() {
            localStorage.setItem('storeProducts', JSON.stringify(products));
        }

        function saveCartToStorage() {
            localStorage.setItem('storeCart', JSON.stringify(cart));
        }

        function loadCartFromStorage() {
            const savedCart = localStorage.getItem('storeCart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
                updateCartDisplay();
            }
        }

        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification p-4 rounded-lg shadow-lg text-white max-w-sm ${
                type === 'success' ? 'bg-green-500' : 
                type === 'error' ? 'bg-red-500' : 
                'bg-blue-500'
            }`;
            notification.innerHTML = `
                <div class="flex items-center">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} mr-2"></i>
                    <span>${message}</span>
                </div>
            `;
            
            document.getElementById('notifications').appendChild(notification);
            
            setTimeout(() => {
                notification.style.opacity = '0';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }

        // Cupons Admin
        function loadAdminCoupons() {
            const tbody = document.getElementById('couponsTableBody');
            tbody.innerHTML = coupons.map(coupon => `
                <tr>
                    <td class="px-6 py-4">
                        <div class="font-medium">${coupon.code}</div>
                    </td>
                    <td class="px-6 py-4 capitalize">
                        ${coupon.type === 'percentage' ? 'Percentual' : 'Valor Fixo'}
                    </td>
                    <td class="px-6 py-4 font-medium">
                        ${coupon.type === 'percentage' ? coupon.value + '%' : 'R$ ' + coupon.value.toFixed(2).replace('.', ',')}
                    </td>
                    <td class="px-6 py-4">
                        ${coupon.expiry ? new Date(coupon.expiry).toLocaleDateString('pt-BR') : 'Sem validade'}
                    </td>
                    <td class="px-6 py-4">
                        ${coupon.usedCount}${coupon.usageLimit > 0 ? '/' + coupon.usageLimit : ''}
                    </td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 text-xs rounded-full ${coupon.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                            ${coupon.status}
                        </span>
                    </td>
                    <td class="px-6 py-4">
                        <button onclick="editCoupon(${coupon.id})" class="text-blue-600 hover:text-blue-800 mr-3">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteCoupon(${coupon.id})" class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        function openCouponModal(couponId = null) {
            editingCouponId = couponId;
            const modal = document.getElementById('couponModal');
            const title = document.getElementById('couponModalTitle');
            
            if (couponId) {
                title.textContent = 'Editar Cupom';
                const coupon = coupons.find(c => c.id === couponId);
                fillCouponForm(coupon);
            } else {
                title.textContent = 'Adicionar Cupom';
                clearCouponForm();
            }
            
            modal.classList.remove('hidden');
        }

        function closeCouponModal() {
            document.getElementById('couponModal').classList.add('hidden');
            editingCouponId = null;
        }

        function fillCouponForm(coupon) {
            document.getElementById('couponCode').value = coupon.code;
            document.getElementById('couponType').value = coupon.type;
            document.getElementById('couponValue').value = coupon.value;
            document.getElementById('couponMinValue').value = coupon.minValue || '';
            document.getElementById('couponExpiry').value = coupon.expiry || '';
            document.getElementById('couponUsageLimit').value = coupon.usageLimit || '';
            document.getElementById('couponStatus').value = coupon.status;
        }

        function clearCouponForm() {
            document.getElementById('couponForm').reset();
            document.getElementById('couponStatus').value = 'ativo';
        }

        function handleCouponSave(e) {
            e.preventDefault();
            
            const couponData = {
                code: document.getElementById('couponCode').value.toUpperCase(),
                type: document.getElementById('couponType').value,
                value: parseFloat(document.getElementById('couponValue').value),
                minValue: parseFloat(document.getElementById('couponMinValue').value) || 0,
                expiry: document.getElementById('couponExpiry').value || null,
                usageLimit: parseInt(document.getElementById('couponUsageLimit').value) || 0,
                status: document.getElementById('couponStatus').value
            };
            
            if (editingCouponId) {
                // Editar cupom existente
                const index = coupons.findIndex(c => c.id === editingCouponId);
                coupons[index] = { ...coupons[index], ...couponData };
                showNotification('Cupom atualizado com sucesso!', 'success');
            } else {
                // Verificar se código já existe
                const existingCoupon = coupons.find(c => c.code === couponData.code);
                if (existingCoupon) {
                    showNotification('Código de cupom já existe!', 'error');
                    return;
                }
                
                // Adicionar novo cupom
                couponData.id = Date.now();
                couponData.usedCount = 0;
                coupons.push(couponData);
                showNotification('Cupom adicionado com sucesso!', 'success');
            }
            
            saveCoupons();
            loadAdminCoupons();
            closeCouponModal();
        }

        function editCoupon(couponId) {
            openCouponModal(couponId);
        }

        function deleteCoupon(couponId) {
            if (confirm('Tem certeza que deseja excluir este cupom?')) {
                coupons = coupons.filter(c => c.id !== couponId);
                saveCoupons();
                loadAdminCoupons();
                showNotification('Cupom excluído com sucesso!', 'success');
            }
        }

        function saveCoupons() {
            localStorage.setItem('storeCoupons', JSON.stringify(coupons));
        }

        // Funções do Garçom Digital
        function toggleWaiterMode() {
            const toggle = document.getElementById('waiterModeToggle');
            const status = document.getElementById('waiterModeStatus');
            const info = document.getElementById('waiterModeInfo');
            
            storeSettings.waiterMode = toggle.checked;
            
            if (toggle.checked) {
                status.textContent = 'Ativado';
                info.classList.remove('hidden');
                showNotification('Modo Garçom Digital ativado!', 'success');
            } else {
                status.textContent = 'Desativado';
                info.classList.add('hidden');
                showNotification('Modo Garçom Digital desativado!', 'success');
            }
            
            localStorage.setItem('storeSettings', JSON.stringify(storeSettings));
            updateWaiterModeDisplay();
        }

        function updateWaiterModeDisplay() {
            const toggle = document.getElementById('waiterModeToggle');
            const status = document.getElementById('waiterModeStatus');
            const info = document.getElementById('waiterModeInfo');
            const couponSection = document.getElementById('customerCouponSection');
            
            if (toggle) {
                toggle.checked = storeSettings.waiterMode;
                status.textContent = storeSettings.waiterMode ? 'Ativado' : 'Desativado';
                
                if (storeSettings.waiterMode) {
                    info.classList.remove('hidden');
                } else {
                    info.classList.add('hidden');
                }
            }
            
            // Mostrar/ocultar seção de cupons baseado na configuração
            if (couponSection) {
                if (storeSettings.waiterMode && storeSettings.allowCoupons !== false) {
                    couponSection.style.display = 'block';
                } else {
                    couponSection.style.display = 'none';
                }
            }
        }

        function handleWaiterSettingsSave(e) {
            e.preventDefault();
            
            storeSettings.deliveryFee = parseFloat(document.getElementById('waiterDeliveryFee').value);
            storeSettings.freeShippingMin = parseFloat(document.getElementById('waiterFreeShipping').value);
            storeSettings.prepTime = parseInt(document.getElementById('waiterPrepTime').value);
            storeSettings.serviceFee = parseFloat(document.getElementById('waiterServiceFee').value);
            storeSettings.requirePhone = document.getElementById('waiterRequirePhone').checked;
            storeSettings.allowCoupons = document.getElementById('waiterAllowCoupons').checked;
            storeSettings.showStock = document.getElementById('waiterShowStock').checked;
            
            localStorage.setItem('storeSettings', JSON.stringify(storeSettings));
            showNotification('Configurações do garçom digital salvas!', 'success');
            
            // Atualizar displays
            updateDeliveryFeeDisplay();
            updateCustomerDeliveryFeeDisplay();
            updateWaiterModeDisplay();
        }

        function loadWaiterOrders() {
            const today = new Date().toDateString();
            const todayOrders = orders.filter(order => 
                new Date(order.date).toDateString() === today
            );
            
            // Atualizar estatísticas
            document.getElementById('waiterOrdersToday').textContent = todayOrders.length;
            
            const couponsUsedToday = todayOrders.filter(order => order.coupon).length;
            document.getElementById('waiterCouponsUsed').textContent = couponsUsedToday;
            
            const avgTicket = todayOrders.length > 0 ? 
                todayOrders.reduce((sum, order) => sum + order.total, 0) / todayOrders.length : 0;
            document.getElementById('waiterAvgTicket').textContent = `R$ ${avgTicket.toFixed(2).replace('.', ',')}`;
            
            // Listar pedidos ativos
            const activeOrders = todayOrders.filter(order => 
                ['pendente', 'confirmado', 'enviado'].includes(order.status)
            );
            
            const ordersList = document.getElementById('waiterOrdersList');
            
            if (activeOrders.length === 0) {
                ordersList.innerHTML = '<p class="text-gray-500 text-center py-8">Nenhum pedido ativo no momento</p>';
            } else {
                ordersList.innerHTML = activeOrders.map(order => `
                    <div class="bg-gray-50 rounded-lg p-4 border-l-4 ${getOrderBorderColor(order.status)}">
                        <div class="flex justify-between items-start mb-2">
                            <div>
                                <h3 class="font-bold">#${order.id.toString().slice(-6)} - ${order.customer.name}</h3>
                                <p class="text-sm text-gray-600">${order.customer.phone}</p>
                            </div>
                            <span class="px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}">
                                ${order.status}
                            </span>
                        </div>
                        
                        <div class="text-sm text-gray-700 mb-2">
                            <strong>Itens:</strong> ${order.items.map(item => `${item.name} (${item.quantity}x)`).join(', ')}
                        </div>
                        
                        <div class="flex justify-between items-center">
                            <div class="text-sm">
                                <span class="font-bold text-green-600">R$ ${order.total.toFixed(2).replace('.', ',')}</span>
                                ${order.deliveryType === 'delivery' ? ' • 🚚 Delivery' : ' • 🏪 Retirada'}
                                ${order.coupon ? ` • 🎫 ${order.coupon.code}` : ''}
                            </div>
                            <div class="space-x-2">
                                <button onclick="updateOrderStatus(${order.id}, 'confirmado')" class="bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700">
                                    Confirmar
                                </button>
                                <button onclick="updateOrderStatus(${order.id}, 'enviado')" class="bg-purple-600 text-white px-2 py-1 rounded text-xs hover:bg-purple-700">
                                    Enviar
                                </button>
                                <button onclick="updateOrderStatus(${order.id}, 'entregue')" class="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700">
                                    Entregar
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        }

        function getOrderBorderColor(status) {
            const colors = {
                'pendente': 'border-yellow-500',
                'confirmado': 'border-blue-500',
                'enviado': 'border-purple-500',
                'entregue': 'border-green-500',
                'cancelado': 'border-red-500'
            };
            return colors[status] || 'border-gray-500';
        }

        // Cupons do Cliente
        function applyCustomerCoupon() {
            const couponCode = document.getElementById('customerCouponCode').value.trim().toUpperCase();
            
            if (!storeSettings.waiterMode || !storeSettings.allowCoupons) {
                showNotification('Cupons não estão disponíveis no momento', 'error');
                return;
            }
            
            if (!couponCode) {
                showNotification('Digite um código de cupom', 'error');
                return;
            }
            
            const coupon = coupons.find(c => 
                c.code.toUpperCase() === couponCode && 
                c.status === 'ativo'
            );
            
            if (!coupon) {
                showNotification('Cupom inválido ou inativo', 'error');
                return;
            }
            
            // Verificar validade
            if (coupon.expiry && new Date(coupon.expiry) < new Date()) {
                showNotification('Cupom expirado', 'error');
                return;
            }
            
            // Verificar limite de uso
            if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
                showNotification('Cupom esgotado', 'error');
                return;
            }
            
            // Verificar valor mínimo
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            if (coupon.minValue && subtotal < coupon.minValue) {
                showNotification(`Valor mínimo de R$ ${coupon.minValue.toFixed(2).replace('.', ',')} não atingido`, 'error');
                return;
            }
            
            customerAppliedCoupon = coupon;
            
            // Mostrar cupom aplicado
            const appliedCouponEl = document.getElementById('customerAppliedCoupon');
            appliedCouponEl.innerHTML = `
                <div class="flex justify-between items-center">
                    <span>Cupom ${coupon.code} aplicado!</span>
                    <button onclick="removeCustomerCoupon()" class="text-red-600 hover:text-red-800">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            appliedCouponEl.classList.remove('hidden');
            
            updateCartDisplay();
            showNotification('Cupom aplicado com sucesso!', 'success');
        }

        function removeCustomerCoupon() {
            customerAppliedCoupon = null;
            document.getElementById('customerCouponCode').value = '';
            document.getElementById('customerAppliedCoupon').classList.add('hidden');
            updateCartDisplay();
            showNotification('Cupom removido', 'success');
        }

        function handleCustomerDeliveryTypeChange(e) {
            customerDeliveryType = e.target.value;
            updateCartDisplay();
        }

        function updateCustomerCheckoutDisplay() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            // Calcular desconto
            let discount = 0;
            if (customerAppliedCoupon) {
                if (customerAppliedCoupon.type === 'percentage') {
                    discount = subtotal * (customerAppliedCoupon.value / 100);
                } else {
                    discount = customerAppliedCoupon.value;
                }
            }
            
            // Taxa de entrega
            const deliveryFee = customerDeliveryType === 'delivery' ? storeSettings.deliveryFee : 0;
            const total = subtotal - discount + deliveryFee;
            
            // Atualizar elementos se existirem
            const subtotalEl = document.getElementById('customerSubtotal');
            const discountEl = document.getElementById('customerDiscount');
            const deliveryFeeEl = document.getElementById('customerDeliveryFee');
            const totalEl = document.getElementById('checkoutTotal');
            
            if (subtotalEl) subtotalEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
            if (discountEl) discountEl.textContent = `-R$ ${discount.toFixed(2).replace('.', ',')}`;
            if (deliveryFeeEl) deliveryFeeEl.textContent = `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`;
            if (totalEl) totalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
            
            // Mostrar/ocultar linhas
            const discountRow = document.getElementById('customerDiscountRow');
            const deliveryRow = document.getElementById('customerDeliveryRow');
            
            if (discountRow) {
                discountRow.style.display = discount > 0 ? 'flex' : 'none';
            }
            
            if (deliveryRow) {
                deliveryRow.style.display = customerDeliveryType === 'delivery' ? 'flex' : 'none';
            }
        }

        function updateCustomerDeliveryFeeDisplay() {
            const displayEl = document.getElementById('customerDeliveryFeeDisplay');
            if (displayEl) {
                displayEl.textContent = storeSettings.deliveryFee.toFixed(2).replace('.', ',');
            }
        }

        // Banners Admin
        function loadAdminBanners() {
            const tbody = document.getElementById('bannersTableBody');
            tbody.innerHTML = banners.map(banner => `
                <tr>
                    <td class="px-6 py-4">
                        <div class="w-20 h-12 bg-gradient-to-r ${banner.background} rounded flex items-center justify-center text-white text-xs font-bold">
                            Preview
                        </div>
                    </td>
                    <td class="px-6 py-4">
                        <div class="font-medium">${banner.title}</div>
                        ${banner.subtitle ? `<div class="text-sm text-gray-500">${banner.subtitle}</div>` : ''}
                    </td>
                    <td class="px-6 py-4">${banner.order}</td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 text-xs rounded-full ${banner.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                            ${banner.status}
                        </span>
                    </td>
                    <td class="px-6 py-4">
                        <button onclick="editBanner(${banner.id})" class="text-blue-600 hover:text-blue-800 mr-3">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteBanner(${banner.id})" class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        function openBannerModal(bannerId = null) {
            editingBannerId = bannerId;
            const modal = document.getElementById('bannerModal');
            const title = document.getElementById('bannerModalTitle');
            
            if (bannerId) {
                title.textContent = 'Editar Banner';
                const banner = banners.find(b => b.id === bannerId);
                fillBannerForm(banner);
            } else {
                title.textContent = 'Adicionar Banner';
                clearBannerForm();
            }
            
            modal.classList.remove('hidden');
        }

        function closeBannerModal() {
            document.getElementById('bannerModal').classList.add('hidden');
            editingBannerId = null;
        }

        function fillBannerForm(banner) {
            document.getElementById('bannerTitle').value = banner.title;
            document.getElementById('bannerSubtitle').value = banner.subtitle || '';
            document.getElementById('bannerBackgroundType').value = banner.backgroundType || 'gradient';
            document.getElementById('bannerBackground').value = banner.background || 'from-purple-600 to-blue-600';
            document.getElementById('bannerButtonText').value = banner.buttonText || '';
            document.getElementById('bannerButtonLink').value = banner.buttonLink || '';
            document.getElementById('bannerOrder').value = banner.order;
            document.getElementById('bannerStatus').value = banner.status;
            
            // Mostrar/ocultar opções baseado no tipo
            toggleBannerBackgroundOptions();
            
            // Preencher imagem se existir
            if (banner.backgroundType === 'image' && banner.imageUrl) {
                document.getElementById('bannerImageUrl').value = banner.imageUrl;
                showBannerImagePreview(banner.imageUrl);
            }
        }

        function clearBannerForm() {
            document.getElementById('bannerForm').reset();
            document.getElementById('bannerStatus').value = 'ativo';
            document.getElementById('bannerOrder').value = banners.length + 1;
            document.getElementById('bannerBackgroundType').value = 'gradient';
            toggleBannerBackgroundOptions();
            hideBannerImagePreview();
        }

        function handleBannerSave(e) {
            e.preventDefault();
            
            const backgroundType = document.getElementById('bannerBackgroundType').value;
            
            // Determinar imagem se tipo for imagem
            let imageUrl = '';
            const fileInput = document.getElementById('bannerImageFile');
            const urlInput = document.getElementById('bannerImageUrl');
            
            if (backgroundType === 'image') {
                if (fileInput.files[0]) {
                    // Usar arquivo carregado (base64)
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        saveBannerWithImage(e.target.result);
                    };
                    reader.readAsDataURL(fileInput.files[0]);
                    return; // Sair da função, continuar no callback
                } else if (urlInput.value.trim()) {
                    // Usar URL
                    imageUrl = urlInput.value.trim();
                }
            }
            
            saveBannerWithImage(imageUrl);
            
            function saveBannerWithImage(image) {
                const bannerData = {
                    title: document.getElementById('bannerTitle').value,
                    subtitle: document.getElementById('bannerSubtitle').value,
                    backgroundType: backgroundType,
                    background: document.getElementById('bannerBackground').value,
                    imageUrl: image,
                    buttonText: document.getElementById('bannerButtonText').value,
                    buttonLink: document.getElementById('bannerButtonLink').value,
                    order: parseInt(document.getElementById('bannerOrder').value),
                    status: document.getElementById('bannerStatus').value
                };
                
                if (editingBannerId) {
                    // Editar banner existente
                    const index = banners.findIndex(b => b.id === editingBannerId);
                    banners[index] = { ...banners[index], ...bannerData };
                    showNotification('Banner atualizado com sucesso!', 'success');
                } else {
                    // Adicionar novo banner
                    bannerData.id = Date.now();
                    banners.push(bannerData);
                    showNotification('Banner adicionado com sucesso!', 'success');
                }
                
                saveBanners();
                loadAdminBanners();
                loadBanners();
                closeBannerModal();
            }
        }

        function editBanner(bannerId) {
            openBannerModal(bannerId);
        }

        function deleteBanner(bannerId) {
            if (confirm('Tem certeza que deseja excluir este banner?')) {
                banners = banners.filter(b => b.id !== bannerId);
                saveBanners();
                loadAdminBanners();
                loadBanners();
                showNotification('Banner excluído com sucesso!', 'success');
            }
        }

        function saveBanners() {
            localStorage.setItem('storeBanners', JSON.stringify(banners));
        }

        // Funções para Banner com Imagem
        function toggleBannerBackgroundOptions() {
            const type = document.getElementById('bannerBackgroundType').value;
            const gradientOptions = document.getElementById('bannerGradientOptions');
            const imageOptions = document.getElementById('bannerImageOptions');
            
            if (type === 'image') {
                gradientOptions.classList.add('hidden');
                imageOptions.classList.remove('hidden');
            } else {
                gradientOptions.classList.remove('hidden');
                imageOptions.classList.add('hidden');
            }
        }

        function handleBannerImageFile(e) {
            const file = e.target.files[0];
            if (file) {
                // Verificar tamanho do arquivo (máx 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    showNotification('Arquivo muito grande! Máximo 5MB.', 'error');
                    e.target.value = '';
                    return;
                }
                
                // Verificar tipo do arquivo
                const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
                if (!allowedTypes.includes(file.type)) {
                    showNotification('Formato não suportado! Use JPG, JPEG, PNG ou WEBP.', 'error');
                    e.target.value = '';
                    return;
                }
                
                // Criar preview
                const reader = new FileReader();
                reader.onload = function(e) {
                    showBannerImagePreview(e.target.result);
                    // Limpar URL se arquivo foi selecionado
                    document.getElementById('bannerImageUrl').value = '';
                };
                reader.readAsDataURL(file);
            }
        }

        function handleBannerImageUrl(e) {
            const url = e.target.value.trim();
            if (url) {
                // Verificar se é uma URL válida
                try {
                    new URL(url);
                    showBannerImagePreview(url);
                    // Limpar arquivo se URL foi inserida
                    document.getElementById('bannerImageFile').value = '';
                } catch {
                    hideBannerImagePreview();
                }
            } else {
                hideBannerImagePreview();
            }
        }

        function showBannerImagePreview(src) {
            const preview = document.getElementById('bannerImagePreview');
            const img = document.getElementById('bannerImagePreviewImg');
            
            img.src = src;
            img.onerror = function() {
                showNotification('Erro ao carregar imagem!', 'error');
                hideBannerImagePreview();
            };
            
            preview.classList.remove('hidden');
        }

        function hideBannerImagePreview() {
            const preview = document.getElementById('bannerImagePreview');
            preview.classList.add('hidden');
        }

        function removeBannerImagePreview() {
            document.getElementById('bannerImageFile').value = '';
            document.getElementById('bannerImageUrl').value = '';
            hideBannerImagePreview();
        }

        // Funções para Logo
        function handleLogoImageFile(e) {
            const file = e.target.files[0];
            if (file) {
                // Verificar tamanho do arquivo (máx 2MB)
                if (file.size > 2 * 1024 * 1024) {
                    showNotification('Arquivo muito grande! Máximo 2MB.', 'error');
                    e.target.value = '';
                    return;
                }
                
                // Verificar tipo do arquivo
                const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml'];
                if (!allowedTypes.includes(file.type)) {
                    showNotification('Formato não suportado! Use JPG, JPEG, PNG, WEBP ou SVG.', 'error');
                    e.target.value = '';
                    return;
                }
                
                // Criar preview
                const reader = new FileReader();
                reader.onload = function(e) {
                    showLogoImagePreview(e.target.result);
                    // Limpar URL se arquivo foi selecionado
                    document.getElementById('logoImageUrl').value = '';
                };
                reader.readAsDataURL(file);
            }
        }

        function handleLogoImageUrl(e) {
            const url = e.target.value.trim();
            if (url) {
                // Verificar se é uma URL válida
                try {
                    new URL(url);
                    showLogoImagePreview(url);
                    // Limpar arquivo se URL foi inserida
                    document.getElementById('logoImageFile').value = '';
                } catch {
                    hideLogoImagePreview();
                }
            } else {
                hideLogoImagePreview();
            }
        }

        function showLogoImagePreview(src) {
            const preview = document.getElementById('logoImagePreview');
            const img = document.getElementById('logoImagePreviewImg');
            
            img.src = src;
            img.onerror = function() {
                showNotification('Erro ao carregar imagem!', 'error');
                hideLogoImagePreview();
            };
            
            preview.classList.remove('hidden');
            updateLogoPreview(src);
        }

        function hideLogoImagePreview() {
            const preview = document.getElementById('logoImagePreview');
            preview.classList.add('hidden');
            updateLogoPreview(null);
        }

        function removeLogoImagePreview() {
            document.getElementById('logoImageFile').value = '';
            document.getElementById('logoImageUrl').value = '';
            hideLogoImagePreview();
        }

        function updateLogoPreview(logoUrl) {
            const container = document.getElementById('logoPreviewContainer');
            const headerLogo = document.getElementById('headerLogo');
            
            if (logoUrl) {
                const logoSize = document.querySelector('input[name="logoSize"]:checked')?.value || 'medium';
                const sizeClass = logoSize === 'small' ? 'w-8 h-8' : logoSize === 'large' ? 'w-16 h-16' : 'w-12 h-12';
                
                container.innerHTML = `<img src="${logoUrl}" alt="Logo" class="${sizeClass} object-contain">`;
                
                // Atualizar header real se configurações foram salvas
                if (storeSettings.logo && storeSettings.logo.url) {
                    const headerSizeClass = storeSettings.logo.size === 'small' ? 'w-6 h-6' : 
                                          storeSettings.logo.size === 'large' ? 'w-10 h-10' : 'w-8 h-8';
                    headerLogo.innerHTML = `<img src="${storeSettings.logo.url}" alt="Logo" class="${headerSizeClass} object-contain">`;
                }
            } else {
                container.innerHTML = '<i class="fas fa-store text-2xl"></i>';
                headerLogo.innerHTML = '<i class="fas fa-store text-2xl"></i>';
            }
        }

        function updateLogoSizePreview() {
            const logoImg = document.getElementById('logoImagePreviewImg');
            if (logoImg && logoImg.src) {
                updateLogoPreview(logoImg.src);
            }
        }

        function updateSystemColorPreview() {
            const selectedColor = document.querySelector('input[name="systemColor"]:checked').value;
            const headerPreview = document.getElementById('headerPreview');
            
            const colorClasses = {
                blue: 'bg-blue-600',
                green: 'bg-green-600',
                purple: 'bg-purple-600',
                red: 'bg-red-600',
                orange: 'bg-orange-600',
                teal: 'bg-teal-600',
                indigo: 'bg-indigo-600',
                pink: 'bg-pink-600'
            };
            
            // Remover todas as classes de cor
            Object.values(colorClasses).forEach(cls => {
                headerPreview.classList.remove(cls);
            });
            
            // Adicionar nova cor
            headerPreview.classList.add(colorClasses[selectedColor]);
        }

        function updateStoreNamePreview() {
            const storeName = document.getElementById('storeName').value;
            document.getElementById('storeNamePreview').textContent = storeName;
        }

        function handleVisualSettingsSave(e) {
            e.preventDefault();
            
            // Determinar logo
            let logoUrl = '';
            const fileInput = document.getElementById('logoImageFile');
            const urlInput = document.getElementById('logoImageUrl');
            
            if (fileInput.files[0]) {
                // Usar arquivo carregado (base64)
                const reader = new FileReader();
                reader.onload = function(e) {
                    saveVisualSettingsWithLogo(e.target.result);
                };
                reader.readAsDataURL(fileInput.files[0]);
                return; // Sair da função, continuar no callback
            } else if (urlInput.value.trim()) {
                // Usar URL
                logoUrl = urlInput.value.trim();
            }
            
            saveVisualSettingsWithLogo(logoUrl);
            
            function saveVisualSettingsWithLogo(logo) {
                const logoSize = document.querySelector('input[name="logoSize"]:checked')?.value || 'medium';
                const systemColor = document.querySelector('input[name="systemColor"]:checked').value;
                
                storeSettings.logo = {
                    url: logo,
                    size: logoSize
                };
                storeSettings.systemColor = systemColor;
                
                localStorage.setItem('storeSettings', JSON.stringify(storeSettings));
                
                // Aplicar mudanças imediatamente
                applyVisualSettings();
                
                showNotification('Configurações visuais salvas com sucesso!', 'success');
            }
        }

        function applyVisualSettings() {
            // Atualizar logo no header
            const headerLogo = document.getElementById('headerLogo');
            const headerStoreName = document.getElementById('headerStoreName');
            
            if (storeSettings.logo && storeSettings.logo.url) {
                const sizeClass = storeSettings.logo.size === 'small' ? 'w-6 h-6' : 
                                storeSettings.logo.size === 'large' ? 'w-10 h-10' : 'w-8 h-8';
                headerLogo.innerHTML = `<img src="${storeSettings.logo.url}" alt="Logo" class="${sizeClass} object-contain" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                                       <i class="fas fa-store text-2xl" style="display:none;"></i>`;
            } else {
                headerLogo.innerHTML = '<i class="fas fa-store text-2xl"></i>';
            }
            
            // Atualizar nome da loja
            headerStoreName.textContent = storeSettings.name;
            
            // Atualizar rodapé
            updateFooterInfo();
            
            // Atualizar cor do sistema
            updateSystemColors(storeSettings.systemColor);
        }

        function updateFooterInfo() {
            // Atualizar informações no rodapé
            document.getElementById('footerStoreName').textContent = storeSettings.name;
            document.getElementById('footerStoreAddress').textContent = storeSettings.address;
            document.getElementById('footerStorePhone').textContent = formatPhoneNumber(storeSettings.whatsapp);
            document.getElementById('footerCopyright').textContent = storeSettings.name;
        }

        function formatPhoneNumber(phone) {
            // Formatar número do WhatsApp para exibição
            const cleaned = phone.replace(/\D/g, '');
            if (cleaned.length === 13 && cleaned.startsWith('55')) {
                // Formato brasileiro: 5511999999999 -> (11) 99999-9999
                const ddd = cleaned.substring(2, 4);
                const firstPart = cleaned.substring(4, 9);
                const secondPart = cleaned.substring(9, 13);
                return `(${ddd}) ${firstPart}-${secondPart}`;
            }
            return phone;
        }

        function updateSystemColors(color) {
            const colorMap = {
                blue: { primary: 'blue-600', hover: 'blue-700', light: 'blue-100' },
                green: { primary: 'green-600', hover: 'green-700', light: 'green-100' },
                purple: { primary: 'purple-600', hover: 'purple-700', light: 'purple-100' },
                red: { primary: 'red-600', hover: 'red-700', light: 'red-100' },
                orange: { primary: 'orange-600', hover: 'orange-700', light: 'orange-100' },
                teal: { primary: 'teal-600', hover: 'teal-700', light: 'teal-100' },
                indigo: { primary: 'indigo-600', hover: 'indigo-700', light: 'indigo-100' },
                pink: { primary: 'pink-600', hover: 'pink-700', light: 'pink-100' }
            };
            
            const colors = colorMap[color] || colorMap.blue;
            
            // Atualizar header
            const header = document.querySelector('header');
            header.className = header.className.replace(/bg-\w+-600/, `bg-${colors.primary}`);
            
            // Atualizar botões principais
            document.querySelectorAll('.bg-blue-600').forEach(el => {
                if (!el.classList.contains('bg-green-600') && !el.classList.contains('bg-red-600') && !el.classList.contains('bg-yellow-500')) {
                    el.className = el.className.replace(/bg-blue-600/, `bg-${colors.primary}`);
                }
            });
            
            document.querySelectorAll('.hover\\:bg-blue-700').forEach(el => {
                el.className = el.className.replace(/hover:bg-blue-700/, `hover:bg-${colors.hover}`);
            });
            
            document.querySelectorAll('.text-blue-600').forEach(el => {
                if (!el.classList.contains('text-green-600') && !el.classList.contains('text-red-600')) {
                    el.className = el.className.replace(/text-blue-600/, `text-${colors.primary}`);
                }
            });
        }

        // Funções de Reserva
        function loadAdminReservations() {
            loadReservationTables();
            loadReservationsTable();
            
            // Definir data padrão como hoje
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('reservationFilterDate').value = today;
        }

        function loadReservationTables() {
            const tableSelect = document.getElementById('reservationTable');
            const filterTableSelect = document.getElementById('reservationFilterTable');
            
            const tableOptions = tables.map(table => 
                `<option value="${table.id}">${table.name} (${table.capacity} pessoas) - ${table.location}</option>`
            ).join('');
            
            tableSelect.innerHTML = '<option value="">Selecione uma mesa...</option>' + tableOptions;
            filterTableSelect.innerHTML = '<option value="">Todas</option>' + tableOptions;
        }

        function loadReservationsTable() {
            const tbody = document.getElementById('reservationsTableBody');
            
            if (reservations.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="8" class="px-6 py-8 text-center text-gray-500">
                            <i class="fas fa-calendar-times text-4xl mb-4"></i>
                            <p>Nenhuma reserva encontrada</p>
                            <p class="text-sm">Clique em "Nova Reserva" para adicionar a primeira reserva</p>
                        </td>
                    </tr>
                `;
                return;
            }
            
            tbody.innerHTML = reservations.map(reservation => {
                const table = tables.find(t => t.id === reservation.tableId);
                const tableName = table ? table.name : 'Mesa não encontrada';
                
                return `
                    <tr>
                        <td class="px-6 py-4">
                            <div class="font-medium">#${reservation.id.toString().slice(-6)}</div>
                            <div class="text-sm text-gray-500">${new Date(reservation.createdAt).toLocaleDateString('pt-BR')}</div>
                        </td>
                        <td class="px-6 py-4">
                            <div class="font-medium">${reservation.customer.name}</div>
                            <div class="text-sm text-gray-500">${reservation.customer.phone}</div>
                            ${reservation.customer.email ? `<div class="text-sm text-gray-500">${reservation.customer.email}</div>` : ''}
                        </td>
                        <td class="px-6 py-4">
                            <div class="font-medium">${tableName}</div>
                            <div class="text-sm text-gray-500">${table ? table.location : ''}</div>
                        </td>
                        <td class="px-6 py-4">
                            <div class="font-medium">${new Date(reservation.date).toLocaleDateString('pt-BR')}</div>
                            <div class="text-sm text-gray-500">${reservation.time}</div>
                        </td>
                        <td class="px-6 py-4">
                            <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                👥 ${reservation.people} ${reservation.people === 1 ? 'pessoa' : 'pessoas'}
                            </span>
                        </td>
                        <td class="px-6 py-4">
                            <div class="text-sm">${reservation.eventType}</div>
                            ${reservation.customEventType ? `<div class="text-xs text-gray-500">${reservation.customEventType}</div>` : ''}
                        </td>
                        <td class="px-6 py-4">
                            <span class="px-2 py-1 text-xs rounded-full ${getReservationStatusColor(reservation.status)}">
                                ${getReservationStatusText(reservation.status)}
                            </span>
                        </td>
                        <td class="px-6 py-4">
                            <button onclick="editReservation(${reservation.id})" class="text-blue-600 hover:text-blue-800 mr-3" title="Editar">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="viewReservation(${reservation.id})" class="text-green-600 hover:text-green-800 mr-3" title="Visualizar">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button onclick="deleteReservation(${reservation.id})" class="text-red-600 hover:text-red-800" title="Excluir">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function getReservationStatusColor(status) {
            const colors = {
                'pendente': 'bg-yellow-100 text-yellow-800',
                'confirmada': 'bg-green-100 text-green-800',
                'em_andamento': 'bg-blue-100 text-blue-800',
                'finalizada': 'bg-gray-100 text-gray-800',
                'cancelada': 'bg-red-100 text-red-800'
            };
            return colors[status] || 'bg-gray-100 text-gray-800';
        }

        function getReservationStatusText(status) {
            const texts = {
                'pendente': '⏳ Pendente',
                'confirmada': '✅ Confirmada',
                'em_andamento': '🍽️ Em Andamento',
                'finalizada': '✨ Finalizada',
                'cancelada': '❌ Cancelada'
            };
            return texts[status] || status;
        }

        function openReservationModal(reservationId = null) {
            editingReservationId = reservationId;
            const modal = document.getElementById('reservationModal');
            const title = document.getElementById('reservationModalTitle');
            
            loadReservationTables();
            
            if (reservationId) {
                title.textContent = 'Editar Reserva';
                const reservation = reservations.find(r => r.id === reservationId);
                fillReservationForm(reservation);
            } else {
                title.textContent = 'Nova Reserva';
                clearReservationForm();
            }
            
            modal.classList.remove('hidden');
        }

        function closeReservationModal() {
            document.getElementById('reservationModal').classList.add('hidden');
            editingReservationId = null;
        }

        function fillReservationForm(reservation) {
            document.getElementById('reservationCustomerName').value = reservation.customer.name;
            document.getElementById('reservationCustomerPhone').value = reservation.customer.phone;
            document.getElementById('reservationCustomerEmail').value = reservation.customer.email || '';
            document.getElementById('reservationTable').value = reservation.tableId;
            document.getElementById('reservationDate').value = reservation.date;
            document.getElementById('reservationTime').value = reservation.time;
            document.getElementById('reservationPeople').value = reservation.people;
            document.getElementById('reservationEventType').value = reservation.eventType;
            document.getElementById('reservationCustomEventType').value = reservation.customEventType || '';
            document.getElementById('reservationNotes').value = reservation.notes || '';
            document.getElementById('reservationStatus').value = reservation.status;
            
            // Preferências
            document.getElementById('reservationHighChair').checked = reservation.preferences?.highChair || false;
            document.getElementById('reservationAccessible').checked = reservation.preferences?.accessible || false;
            document.getElementById('reservationQuiet').checked = reservation.preferences?.quiet || false;
            document.getElementById('reservationDecoration').checked = reservation.preferences?.decoration || false;
            
            // Mostrar campo customizado se necessário
            handleReservationEventTypeChange();
        }

        function clearReservationForm() {
            document.getElementById('reservationForm').reset();
            document.getElementById('reservationStatus').value = 'pendente';
            
            // Definir data mínima como hoje
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('reservationDate').min = today;
            document.getElementById('reservationDate').value = today;
            
            // Ocultar campo customizado
            document.getElementById('customEventTypeField').classList.add('hidden');
        }

        function handleReservationEventTypeChange() {
            const eventType = document.getElementById('reservationEventType').value;
            const customField = document.getElementById('customEventTypeField');
            
            if (eventType === 'Outro') {
                customField.classList.remove('hidden');
                document.getElementById('reservationCustomEventType').required = true;
            } else {
                customField.classList.add('hidden');
                document.getElementById('reservationCustomEventType').required = false;
            }
        }

        function handleReservationSave(e) {
            e.preventDefault();
            
            const reservationData = {
                customer: {
                    name: document.getElementById('reservationCustomerName').value,
                    phone: document.getElementById('reservationCustomerPhone').value,
                    email: document.getElementById('reservationCustomerEmail').value
                },
                tableId: parseInt(document.getElementById('reservationTable').value),
                date: document.getElementById('reservationDate').value,
                time: document.getElementById('reservationTime').value,
                people: parseInt(document.getElementById('reservationPeople').value),
                eventType: document.getElementById('reservationEventType').value,
                customEventType: document.getElementById('reservationCustomEventType').value,
                notes: document.getElementById('reservationNotes').value,
                status: document.getElementById('reservationStatus').value,
                preferences: {
                    highChair: document.getElementById('reservationHighChair').checked,
                    accessible: document.getElementById('reservationAccessible').checked,
                    quiet: document.getElementById('reservationQuiet').checked,
                    decoration: document.getElementById('reservationDecoration').checked
                }
            };
            
            if (editingReservationId) {
                // Editar reserva existente
                const index = reservations.findIndex(r => r.id === editingReservationId);
                reservations[index] = { ...reservations[index], ...reservationData };
                showNotification('Reserva atualizada com sucesso!', 'success');
            } else {
                // Adicionar nova reserva
                reservationData.id = Date.now();
                reservationData.createdAt = new Date().toISOString();
                reservations.push(reservationData);
                showNotification('Reserva criada com sucesso!', 'success');
            }
            
            saveReservations();
            loadReservationsTable();
            closeReservationModal();
        }

        function editReservation(reservationId) {
            openReservationModal(reservationId);
        }

        function viewReservation(reservationId) {
            const reservation = reservations.find(r => r.id === reservationId);
            const table = tables.find(t => t.id === reservation.tableId);
            
            if (reservation) {
                const preferences = [];
                if (reservation.preferences?.highChair) preferences.push('👶 Cadeirinha para bebê');
                if (reservation.preferences?.accessible) preferences.push('♿ Mesa acessível');
                if (reservation.preferences?.quiet) preferences.push('🤫 Ambiente reservado');
                if (reservation.preferences?.decoration) preferences.push('🎈 Decoração especial');
                
                const preferencesText = preferences.length > 0 ? '\n\nPreferências:\n' + preferences.join('\n') : '';
                
                alert(`📋 DETALHES DA RESERVA #${reservation.id.toString().slice(-6)}

👤 Cliente: ${reservation.customer.name}
📱 Telefone: ${reservation.customer.phone}
${reservation.customer.email ? `📧 E-mail: ${reservation.customer.email}\n` : ''}
🍽️ Mesa: ${table ? table.name : 'Mesa não encontrada'} (${table ? table.location : ''})
📅 Data: ${new Date(reservation.date).toLocaleDateString('pt-BR')}
🕐 Horário: ${reservation.time}
👥 Pessoas: ${reservation.people}
🎉 Evento: ${reservation.eventType}${reservation.customEventType ? ` - ${reservation.customEventType}` : ''}
📊 Status: ${getReservationStatusText(reservation.status)}

${reservation.notes ? `📝 Observações: ${reservation.notes}` : ''}${preferencesText}

📅 Criada em: ${new Date(reservation.createdAt).toLocaleDateString('pt-BR')} às ${new Date(reservation.createdAt).toLocaleTimeString('pt-BR')}`);
            }
        }

        function deleteReservation(reservationId) {
            if (confirm('Tem certeza que deseja excluir esta reserva?')) {
                reservations = reservations.filter(r => r.id !== reservationId);
                saveReservations();
                loadReservationsTable();
                showNotification('Reserva excluída com sucesso!', 'success');
            }
        }

        function filterReservations() {
            const filterDate = document.getElementById('reservationFilterDate').value;
            const filterStatus = document.getElementById('reservationFilterStatus').value;
            const filterTable = document.getElementById('reservationFilterTable').value;
            
            let filteredReservations = [...reservations];
            
            if (filterDate) {
                filteredReservations = filteredReservations.filter(r => r.date === filterDate);
            }
            
            if (filterStatus) {
                filteredReservations = filteredReservations.filter(r => r.status === filterStatus);
            }
            
            if (filterTable) {
                filteredReservations = filteredReservations.filter(r => r.tableId === parseInt(filterTable));
            }
            
            // Atualizar tabela com reservas filtradas
            const tbody = document.getElementById('reservationsTableBody');
            
            if (filteredReservations.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="8" class="px-6 py-8 text-center text-gray-500">
                            <i class="fas fa-search text-4xl mb-4"></i>
                            <p>Nenhuma reserva encontrada com os filtros aplicados</p>
                        </td>
                    </tr>
                `;
                return;
            }
            
            tbody.innerHTML = filteredReservations.map(reservation => {
                const table = tables.find(t => t.id === reservation.tableId);
                const tableName = table ? table.name : 'Mesa não encontrada';
                
                return `
                    <tr>
                        <td class="px-6 py-4">
                            <div class="font-medium">#${reservation.id.toString().slice(-6)}</div>
                            <div class="text-sm text-gray-500">${new Date(reservation.createdAt).toLocaleDateString('pt-BR')}</div>
                        </td>
                        <td class="px-6 py-4">
                            <div class="font-medium">${reservation.customer.name}</div>
                            <div class="text-sm text-gray-500">${reservation.customer.phone}</div>
                            ${reservation.customer.email ? `<div class="text-sm text-gray-500">${reservation.customer.email}</div>` : ''}
                        </td>
                        <td class="px-6 py-4">
                            <div class="font-medium">${tableName}</div>
                            <div class="text-sm text-gray-500">${table ? table.location : ''}</div>
                        </td>
                        <td class="px-6 py-4">
                            <div class="font-medium">${new Date(reservation.date).toLocaleDateString('pt-BR')}</div>
                            <div class="text-sm text-gray-500">${reservation.time}</div>
                        </td>
                        <td class="px-6 py-4">
                            <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                👥 ${reservation.people} ${reservation.people === 1 ? 'pessoa' : 'pessoas'}
                            </span>
                        </td>
                        <td class="px-6 py-4">
                            <div class="text-sm">${reservation.eventType}</div>
                            ${reservation.customEventType ? `<div class="text-xs text-gray-500">${reservation.customEventType}</div>` : ''}
                        </td>
                        <td class="px-6 py-4">
                            <span class="px-2 py-1 text-xs rounded-full ${getReservationStatusColor(reservation.status)}">
                                ${getReservationStatusText(reservation.status)}
                            </span>
                        </td>
                        <td class="px-6 py-4">
                            <button onclick="editReservation(${reservation.id})" class="text-blue-600 hover:text-blue-800 mr-3" title="Editar">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="viewReservation(${reservation.id})" class="text-green-600 hover:text-green-800 mr-3" title="Visualizar">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button onclick="deleteReservation(${reservation.id})" class="text-red-600 hover:text-red-800" title="Excluir">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function toggleReservationSettings() {
            const checkbox = document.getElementById('categoryEnableReservation');
            const settings = document.getElementById('reservationSettings');
            
            if (checkbox.checked) {
                settings.classList.remove('hidden');
            } else {
                settings.classList.add('hidden');
            }
        }

        function toggleAdvanceTimeSettings() {
            const checkbox = document.getElementById('categoryRequireAdvance');
            const settings = document.getElementById('advanceTimeSettings');
            
            if (checkbox.checked) {
                settings.classList.remove('hidden');
            } else {
                settings.classList.add('hidden');
            }
        }

        function saveReservations() {
            localStorage.setItem('storeReservations', JSON.stringify(reservations));
        }

        function saveTables() {
            localStorage.setItem('storeTables', JSON.stringify(tables));
        }

        // Funções globais para event handlers
        window.toggleBannerBackgroundOptions = toggleBannerBackgroundOptions;

        // Funções globais para event handlers
        window.addToCart = addToCart;
        window.removeFromCart = removeFromCart;
        window.updateCartQuantity = updateCartQuantity;
        window.editCategory = editCategory;
        window.deleteCategory = deleteCategory;
        window.editProduct = editProduct;
        window.deleteProduct = deleteProduct;
        window.updateOrderStatus = updateOrderStatus;
        window.viewOrder = viewOrder;
        window.deleteOrder = deleteOrder;
        window.addToAdminCart = addToAdminCart;
        window.removeFromAdminCart = removeFromAdminCart;
        window.updateAdminCartQuantity = updateAdminCartQuantity;
        window.removeCoupon = removeCoupon;
        window.removeCustomerCoupon = removeCustomerCoupon;
        window.editCoupon = editCoupon;
        window.deleteCoupon = deleteCoupon;
        window.editBanner = editBanner;
        window.deleteBanner = deleteBanner;
        window.goToBanner = goToBanner;
        window.editReservation = editReservation;
        window.viewReservation = viewReservation;
        window.deleteReservation = deleteReservation;
    

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'97ec464f51faf61e',t:'MTc1NzgxNTA1OC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();

// Mostrar botão Admin após 5 cliques no logotipo
document.addEventListener("DOMContentLoaded", () => {
    const logo = document.getElementById("headerLogo");
    const adminBtn = document.getElementById("adminBtn");
    let clickCount = 0;
    let clickTimeout;

    if (logo && adminBtn) {
        logo.addEventListener("click", () => {
            clickCount++;

            // Resetar se não clicar em 2s
            clearTimeout(clickTimeout);
            clickTimeout = setTimeout(() => {
                clickCount = 0;
            }, 2000);

            if (clickCount >= 5) {
                adminBtn.classList.remove("hidden");
                clickCount = 0; // resetar
            }
        });
    }
});
