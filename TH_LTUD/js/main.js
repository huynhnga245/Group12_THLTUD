// main.js - demo products avec menu complet et filtres
const demoProducts = [
  {id:'PZ001', name:'Pizza Pepperoni', price:120000, category:'pizza', img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop', rating:4.8},
  {id:'PZ002', name:'Pizza Hải sản', price:140000, category:'pizza', img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop', rating:4.6},
  {id:'PZ003', name:'Burger Bò', price:85000, category:'burger', img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop', rating:4.4},
  {id:'PZ004', name:'Salad Trộn', price:60000, category:'salad', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop', rating:4.2},
  {id:'PZ005', name:'Coca Cola', price:20000, category:'drink', img:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300&h=200&fit=crop', rating:4.0},
  {id:'PZ006', name:'Burger Gà', price:75000, category:'burger', img:'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=300&h=200&fit=crop', rating:3.8},
  {id:'PZ007', name:'Pizza Margherita', price:100000, category:'pizza', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop', rating:4.7},
  {id:'PZ008', name:'Salad Caesar', price:70000, category:'salad', img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=200&fit=crop', rating:4.5},
];

// Tạo card sản phẩm avec étoiles
function createCard(product){
  const card = document.createElement('div');
  card.className = 'card product-card';
  
  // Générer les étoiles visuelles
  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating % 1 >= 0.5;
  let starsHTML = '⭐'.repeat(fullStars);
  if(hasHalfStar) starsHTML += '✨';
  
  card.innerHTML = `
    <img src="${product.img}" alt="${product.name}" class="product-img">
    <h3>${product.name}</h3>
    <p class="muted">Mã: ${product.id}</p>
    <p style="color: #ff9800; font-weight: 600;">${starsHTML} ${product.rating}</p>
    <p class="price">${product.price.toLocaleString('vi-VN')} đ</p>
    <a class="btn primary" href="product.html?id=${product.id}">Xem chi tiết</a>
  `;
  return card;
}

// Hiển thị danh sách sản phẩm
function renderProducts(list){
  // Pour home.html (productGrid)
  const homeGrid = document.getElementById('productGrid');
  if(homeGrid){
    homeGrid.innerHTML = "";
    if(list.length === 0){
      homeGrid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; color:#999;'>Không tìm thấy sản phẩm.</p>";
      return;
    }
    list.forEach(p => homeGrid.appendChild(createCard(p)));
  }

  // Pour menu.html (menuGrid)
  const menuGrid = document.getElementById('menuGrid');
  if(menuGrid){
    menuGrid.innerHTML = "";
    if(list.length === 0){
      menuGrid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; padding: 40px; color:#999; font-size: 18px;'>😔 Không tìm thấy sản phẩm phù hợp</p>";
      return;
    }
    list.forEach(p => menuGrid.appendChild(createCard(p)));
  }

  // Mettre à jour le compteur de résultats
  const resultCount = document.getElementById('resultCount');
  const resultsCount = document.getElementById('resultsCount');
  
  if(resultCount) {
    resultCount.textContent = list.length;
  }
  
  if(resultsCount){
    resultsCount.innerHTML = `Hiển thị <strong>${list.length}</strong> sản phẩm`;
  }
}

// Fonction de filtrage complète
function filterProducts(){
  console.log('🔍 Filtrage en cours...');
  
  // Récupérer toutes les valeurs de filtres
  const searchInput = document.getElementById("searchInput");
  const ratingFilter = document.getElementById("ratingFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const sortFilter = document.getElementById("sortFilter");

  const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const minRating = ratingFilter ? parseFloat(ratingFilter.value) || 0 : 0;
  const category = categoryFilter ? categoryFilter.value : "";
  const priceRange = priceFilter ? priceFilter.value : "";
  const sortBy = sortFilter ? sortFilter.value : "default";

  console.log('Filtres:', {keyword, minRating, category, priceRange, sortBy});

  // ===== FILTRAGE =====
  let filtered = demoProducts.filter(p => {
    // 1. Filtre par mot-clé (nom)
    const matchName = p.name.toLowerCase().includes(keyword);
    
    // 2. Filtre par rating
    const matchRating = p.rating >= minRating;
    
    // 3. Filtre par catégorie
    const matchCategory = !category || p.category === category;
    
    // 4. Filtre par prix
    let matchPrice = true;
    if(priceRange){
      if(priceRange.includes('-')){
        const [min, max] = priceRange.split('-').map(v => parseInt(v) * 1000);
        matchPrice = p.price >= min && p.price <= max;
      } else {
        // Cas "150" = plus de 150k
        const min = parseInt(priceRange) * 1000;
        matchPrice = p.price >= min;
      }
    }
    
    return matchName && matchRating && matchCategory && matchPrice;
  });

  console.log(`✅ ${filtered.length} produits trouvés`);

  // ===== TRI =====
  if(sortBy === 'rating-high'){
    filtered.sort((a,b) => b.rating - a.rating);
  } else if(sortBy === 'rating-low'){
    filtered.sort((a,b) => a.rating - b.rating);
  } else if(sortBy === 'price-low'){
    filtered.sort((a,b) => a.price - b.price);
  } else if(sortBy === 'price-high'){
    filtered.sort((a,b) => b.price - a.price);
  } else if(sortBy === 'name-az'){
    filtered.sort((a,b) => a.name.localeCompare(b.name, 'vi'));
  } else if(sortBy === 'name-za'){
    filtered.sort((a,b) => b.name.localeCompare(a.name, 'vi'));
  }

  renderProducts(filtered);
}

// Xóa tất cả bộ lọc
function clearFilters(){
  console.log('🔄 Réinitialisation des filtres');
  
  const searchInput = document.getElementById("searchInput");
  const ratingFilter = document.getElementById("ratingFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const sortFilter = document.getElementById("sortFilter");

  if(searchInput) searchInput.value = "";
  if(ratingFilter) ratingFilter.value = "";
  if(categoryFilter) categoryFilter.value = "";
  if(priceFilter) priceFilter.value = "";
  if(sortFilter) sortFilter.value = "default";

  renderProducts(demoProducts);
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', ()=>{
  console.log('🚀 Main.js chargé! Produits disponibles:', demoProducts.length);
  
  // Affichage initial de tous les produits
  renderProducts(demoProducts);

  // ===== EVENT LISTENERS avec délai pour la recherche =====
  const searchInput = document.getElementById("searchInput");
  const ratingFilter = document.getElementById("ratingFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const sortFilter = document.getElementById("sortFilter");
  const clearBtn = document.getElementById("clearFilters");

  // Recherche avec délai (debounce) pour éviter trop d'appels
  let searchTimeout;
  if(searchInput){
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(filterProducts, 300);
    });
  }

  // Autres filtres : réaction immédiate
  if(ratingFilter) ratingFilter.addEventListener("change", filterProducts);
  if(categoryFilter) categoryFilter.addEventListener("change", filterProducts);
  if(priceFilter) priceFilter.addEventListener("change", filterProducts);
  if(sortFilter) sortFilter.addEventListener("change", filterProducts);

  // Bouton clear
  if(clearBtn) clearBtn.addEventListener("click", clearFilters);

  console.log('✅ Tous les event listeners attachés');
});