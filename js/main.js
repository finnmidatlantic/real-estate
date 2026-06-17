// main.js

// -----------------------------------------------
// HELPER: format a number as currency
// e.g. 2450000 → "$2,450,000"
// -----------------------------------------------
function formatPrice(number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0   // no cents
  }).format(number);
}

// -----------------------------------------------
// BUILD ONE CARD
// This function takes a single property object
// and returns an HTML string for it.
// -----------------------------------------------
function createCard(property) {
  const imageHTML = property.image
    ? `<img src="${property.image}" alt="${property.address}" class="card-image">`
    : `<div class="card-image-placeholder"></div>`;

  return `
    <div class="card" onclick="goToProperty(${property.id})">
      ${imageHTML}
      <div class="card-body">
        <p class="card-type-badge">${property.type}</p>
        <p class="card-price">${formatPrice(property.price)}</p>
        <p class="card-address">${property.address}<br>${property.city}</p>
        <div class="card-details">
          <div class="card-detail"><span>${property.beds}</span> bd</div>
          <div class="card-detail"><span>${property.baths}</span> ba</div>
          <div class="card-detail"><span>${property.sqft.toLocaleString()}</span> sqft</div>
        </div>
      </div>
    </div>
  `;
}
function createSoldCard(property) {
  const imageHTML = property.image
    ? `<img src="${property.image}" alt="${property.address}" class="card-image">`
    : `<div class="card-image-placeholder"></div>`;

  return `
    <div class="card" onclick="goToProperty(${property.id})">
      <div class="card-image-wrapper">
        ${imageHTML}
        <div class="sold-banner">Sold</div>
      </div>
      <div class="card-body">
        <p class="card-type-badge">${property.type}</p>
        <p class="card-price">${formatPrice(property.soldPrice)}</p>
        <p class="sold-date">Sold ${property.soldDate}</p>
        <p class="card-address">${property.address}<br>${property.city}</p>
        <div class="card-details">
          <div class="card-detail"><span>${property.beds}</span> bd</div>
          <div class="card-detail"><span>${property.baths}</span> ba</div>
          <div class="card-detail"><span>${property.sqft.toLocaleString()}</span> sqft</div>
        </div>
      </div>
    </div>
  `;
}


// -----------------------------------------------
// RENDER FEATURED CARDS on the home page
// -----------------------------------------------
function renderFeaturedCards() {
  // Find the container div in index.html by its id
  const container = document.getElementById('featured-cards');

  // If the container doesn't exist on this page, stop here
  // (this function only makes sense on index.html)
  if (!container) return;

  // Filter the properties array down to only featured ones
  const featured = properties.filter(p => p.featured === true);

  // Turn each property object into an HTML card string,
  // then join them all into one big string and inject into the page
  container.innerHTML = featured.map(p => createCard(p)).join('');
}

// -----------------------------------------------
// SEARCH HANDLER — runs when user clicks Search
// -----------------------------------------------
function handleSearch() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();

  if (query === '') return;  // do nothing if search box is empty

  // Send them to listings page with the search term in the URL
  // e.g. listings.html?search=new+hope
  window.location.href = `listings.html?search=${encodeURIComponent(query)}`;
}

// -----------------------------------------------
// NAVIGATE TO PROPERTY DETAIL PAGE
// -----------------------------------------------
function goToProperty(id) {
  window.location.href = `property.html?id=${id}`;
}



// Navbar shadow on scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }
});
function renderSoldListings(results) {
  const container = document.getElementById('sold-cards');
  const countEl   = document.getElementById('results-count');
  const noResults = document.getElementById('no-results');

  if (!container) return;

  if (results.length === 0) {
    container.innerHTML = '';
    noResults.style.display = 'block';
    countEl.textContent = '';
  } else {
    noResults.style.display = 'none';
    countEl.textContent = `${results.length} ${results.length === 1 ? 'property' : 'properties'} found`;
    container.innerHTML = results.map(p => createSoldCard(p)).join('');
  }
}

function applySoldFilters() {
  const search = document.getElementById('filter-search').value.toLowerCase();
  const type   = document.getElementById('filter-type').value;

  const results = properties.filter(p => {
    if (p.status !== 'Sold') return false;   // only sold properties

    const matchesSearch = search === '' ||
      p.address.toLowerCase().includes(search) ||
      p.city.toLowerCase().includes(search);

    const matchesType = type === '' || p.type === type;

    return matchesSearch && matchesType;
  });

  renderSoldListings(results);
}

function resetSoldFilters() {
  document.getElementById('filter-search').value = '';
  document.getElementById('filter-type').value = '';
  applySoldFilters();
}

function initSoldPage() {
  const container = document.getElementById('sold-cards');
  if (!container) return;

  // Start by showing all sold properties
  const sold = properties.filter(p => p.status === 'Sold');
  renderSoldListings(sold);
}
function initListingsPage() {
  const container = document.getElementById('listings-cards');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const searchTerm   = params.get('search');
  const neighborhood = params.get('neighborhood');

  if (neighborhood) {
    document.getElementById('filter-search').value = neighborhood;

    // Update the page header to reflect the neighborhood
    document.getElementById('listings-eyebrow').textContent = 'Neighborhood';
    document.getElementById('listings-title').textContent = `Homes in ${neighborhood}`;

    applyFilters();
  } else if (searchTerm) {
    document.getElementById('filter-search').value = searchTerm;
    applyFilters();
  } else {
    renderListings(properties);
  }
}
// -----------------------------------------------
// PAGE ROUTER — runs the right code per page
// -----------------------------------------------
function init() {
  if (document.getElementById('featured-cards'))   renderFeaturedCards();
  if (document.getElementById('listings-cards'))   initListingsPage();
  if (document.getElementById('sold-cards'))       initSoldPage();
  if (document.getElementById('property-content')) renderPropertyPage();
}
init();

