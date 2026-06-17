// data.js
// This is an array — think of it like a spreadsheet where each
// object ({...}) is one row, representing one property listing.

const properties = [
  {
    id: 1,
    address: "412 Holicong Road",
    city: "New Hope, PA",
    price: 2450000,
    beds: 5,
    baths: 4,
    sqft: 4800,
    type: "Single Family",
    status: "For Sale",
    featured: true,
    image: null
  },
  {
    id: 2,
    address: "87 Bridge Street",
    city: "Lambertville, NJ",
    price: 1875000,
    beds: 4,
    baths: 3,
    sqft: 3600,
    type: "Single Family",
    status: "For Sale",
    featured: true,
    image: null
  },
  {
    id: 3,
    address: "1204 River Road",
    city: "New Hope, PA",
    price: 3200000,
    beds: 6,
    baths: 5,
    sqft: 6200,
    type: "Estate",
    status: "For Sale",
    featured: true,
    image: null
  },
  {
    id: 4,
    address: "33 Mechanic Street",
    city: "New Hope, PA",
    price: 895000,
    beds: 3,
    baths: 2,
    sqft: 2100,
    type: "Townhouse",
    status: "Sold",
    soldPrice: 875000,
    soldDate: "March 2025",
    featured: false,
    image: null
  },
  {
    id: 5,
    address: "56 Aquetong Road",
    city: "Solebury, PA",
    price: 1650000,
    beds: 4,
    baths: 3,
    sqft: 3900,
    type: "Single Family",
    status: "Sold",
    soldPrice: 1590000,
    soldDate: "January 2025",
    featured: false,
    image: null
  },
  {
    id: 6,
    address: "290 Upper Mountain Road",
    city: "New Hope, PA",
    price: 4100000,
    beds: 7,
    baths: 6,
    sqft: 8500,
    type: "Estate",
    status: "For Sale",
    featured: false,
    image: null
  }
];
// -----------------------------------------------
// PROPERTY DETAIL PAGE
// Reads the ?id= from the URL, finds that property,
// and builds the whole page dynamically
// -----------------------------------------------
function renderPropertyPage() {
  const container = document.getElementById('property-content');
  if (!container) return;   // only run on property.html

  // Step 1: read the URL to get the id
  // e.g. "property.html?id=3" → params.get('id') → "3"
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));  // parseInt turns "3" into the number 3

  // Step 2: find the matching property in our data array
  const property = properties.find(p => p.id === id);

  // Step 3: if no property found, show an error state
  if (!property) {
    container.innerHTML = `
      <div class="property-not-found">
        <h2>Property not found</h2>
        <p>This listing may have been removed or the link is incorrect.</p>
        <a href="listings.html" class="btn-outline">View all properties</a>
      </div>
    `;
    return;
  }

  // Step 4: update the browser tab title
  document.title = `${property.address} | Jane Smith | Sotheby's International Realty`;

  // Step 5: build the image or placeholder
  const imageHTML = property.image
    ? `<img src="${property.image}" alt="${property.address}" class="property-hero-image">`
    : `<div class="property-hero-placeholder">Photo coming soon</div>`;

  // Step 6: generate a description (in real life this would be in your data)
  const description = `This exceptional ${property.type.toLowerCase()} at ${property.address} offers an unparalleled living experience in the heart of ${property.city}. Spanning ${property.sqft.toLocaleString()} square feet across ${property.beds} bedrooms and ${property.baths} bathrooms, the property seamlessly blends classic architecture with modern refinement. Represented exclusively by Jane Smith, Kurfiss Sotheby's International Realty.`;

  // Step 7: inject everything into the page
  container.innerHTML = `
    <button class="property-back" onclick="history.back()">
      ← Back to listings
    </button>

    ${imageHTML}

    <div class="property-layout">

      <div class="property-main">
        <p class="property-eyebrow">${property.type} · ${property.status}</p>
        <p class="property-price">${formatPrice(property.price)}</p>
        <p class="property-address">${property.address}, ${property.city}</p>

        <div class="property-stats">
          <div class="property-stat">
            <span class="property-stat-value">${property.beds}</span>
            <span class="property-stat-label">Bedrooms</span>
          </div>
          <div class="property-stat">
            <span class="property-stat-value">${property.baths}</span>
            <span class="property-stat-label">Bathrooms</span>
          </div>
          <div class="property-stat">
            <span class="property-stat-value">${property.sqft.toLocaleString()}</span>
            <span class="property-stat-label">Sq Ft</span>
          </div>
        </div>

        <h2 class="property-description-heading">About this property</h2>
        <p class="property-description">${description}</p>
      </div>

      <div class="property-sidebar">
        <div class="property-contact-card">
          <p class="agent-card-name">Jane Smith</p>
          <p class="agent-card-title">Listing Agent</p>
          <div class="agent-card-divider"></div>
          <input type="text" placeholder="Your name" class="contact-form-field">
          <input type="email" placeholder="Your email" class="contact-form-field">
          <input type="tel" placeholder="Your phone (optional)" class="contact-form-field">
          <textarea class="contact-form-field" placeholder="I'm interested in ${property.address}..."></textarea>
          <button class="contact-form-submit" onclick="handlePropertyInquiry()">
            Request Information
          </button>
        </div>
      </div>

    </div>
  `;
}

// Simple inquiry handler for now
function handlePropertyInquiry() {
  alert('Thank you for your interest! Jane will be in touch shortly.');
}

// Run it
renderPropertyPage();
