const agencyInfo = {
  name: "Lakeside Estate",
  tagline: "Quality, eco-conscious homes in gated communities across Accra."
};

const properties = [
  {
    id: 1,
    title: "Studio Apartment, London Residence",
    location: "Lakeside Estate, Accra",
    price: 38000,
    category: "London Residence",
    image: "images/studio-london.jpg"
  },
  {
    id: 2,
    title: "2 Bedroom London Residence",
    location: "Lakeside Estate, Accra",
    price: 78000,
    category: "London Residence",
    image: "images/2bed-london residence.jpg"
  },
  {
    id: 3,
    title: "2 Bedroom Detached Standard",
    location: "Lakeside Estate, Accra",
    price: 84000,
    category: "Detached",
    image: "images/2bed-detached-standard.jpg"
  },
  {
    id: 4,
    title: "3 Bedrooms Detached with One Boys Quarters",
    location: "Lakeside Estate, Accra",
    price: 195000,
    category: "Detached",
    image: "images/3bed -detached with one boys quarters.jpg"
  }
];

let selectedCategory = "All";
let shortlist = [];

const propertiesGrid = document.getElementById("propertiesGrid");
const filterBar = document.getElementById("filterBar");
const shortlistDrawer = document.getElementById("shortlistDrawer");
const backdrop = document.getElementById("backdrop");
const openShortlistBtn = document.getElementById("openShortlistBtn");
const closeShortlistBtn = document.getElementById("closeShortlistBtn");
const shortlistItemsEl = document.getElementById("shortlistItems");
const shortlistCountEl = document.getElementById("shortlistCount");
const shortlistTotalEl = document.getElementById("shortlistTotal");
const submitInquiryBtn = document.getElementById("submitInquiryBtn");
const statusMsg = document.getElementById("statusMsg");

document.getElementById("brandName").textContent = agencyInfo.name;
document.getElementById("heroTitle").textContent = "Lakeside Estate Homes";
document.getElementById("heroSubtitle").textContent = agencyInfo.tagline;
document.title = `${agencyInfo.name} | Property Shortlist`;

function formatMoney(amount) {
  return "$" + amount.toLocaleString();
}

function getFilteredProperties() {
  if (selectedCategory === "All") {
    return properties;
  }
  return properties.filter((item) => item.category === selectedCategory);
}

function renderProperties() {
  const visibleItems = getFilteredProperties();
  propertiesGrid.innerHTML = "";

  visibleItems.forEach((item) => {
    const isShortlisted = shortlist.some((entry) => entry.id === item.id);
    const card = document.createElement("article");
    card.className = "property-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" />
      <div class="property-meta">${item.category}</div>
      <div class="property-title">${item.title}</div>
      <div class="property-location">${item.location}</div>
      <div class="property-price">${formatMoney(item.price)}</div>
      <button class="select-btn" type="button" data-id="${item.id}">
        ${isShortlisted ? "Added to Shortlist" : "Add to Shortlist"}
      </button>
    `;
    propertiesGrid.appendChild(card);
  });

  document.querySelectorAll(".select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToShortlist(Number(btn.dataset.id));
    });
  });
}

function addToShortlist(propertyId) {
  const alreadyAdded = shortlist.some((entry) => entry.id === propertyId);
  if (!alreadyAdded) {
    const property = properties.find((item) => item.id === propertyId);
    if (!property) return;
    shortlist.push(property);
  }
  statusMsg.textContent = "";
  renderProperties();
  updateShortlistUI();
}

function removeFromShortlist(propertyId) {
  shortlist = shortlist.filter((entry) => entry.id !== propertyId);
  renderProperties();
  updateShortlistUI();
}

function updateShortlistUI() {
  const totalValue = shortlist.reduce((sum, item) => sum + item.price, 0);

  shortlistCountEl.textContent = shortlist.length;
  shortlistTotalEl.textContent = formatMoney(totalValue);

  if (shortlist.length === 0) {
    shortlistItemsEl.innerHTML = "<p>Your shortlist is empty.</p>";
    return;
  }

  shortlistItemsEl.innerHTML = "";
  shortlist.forEach((item) => {
    const row = document.createElement("div");
    row.className = "shortlist-row";
    row.innerHTML = `
      <div>
        <div><strong>${item.title}</strong></div>
        <div class="property-location">${item.location} • ${formatMoney(item.price)}</div>
      </div>
      <button class="remove-btn" type="button" data-id="${item.id}">Remove</button>
    `;
    shortlistItemsEl.appendChild(row);
  });

  shortlistItemsEl.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeFromShortlist(Number(btn.dataset.id));
    });
  });
}

function toggleDrawer(isOpen) {
  shortlistDrawer.classList.toggle("open", isOpen);
  backdrop.classList.toggle("show", isOpen);
  shortlistDrawer.setAttribute("aria-hidden", String(!isOpen));
}

filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedCategory = btn.dataset.category;
    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProperties();
  });
});

openShortlistBtn.addEventListener("click", () => toggleDrawer(true));
closeShortlistBtn.addEventListener("click", () => toggleDrawer(false));
backdrop.addEventListener("click", () => toggleDrawer(false));

submitInquiryBtn.addEventListener("click", () => {
  if (shortlist.length === 0) {
    statusMsg.textContent = "Please add at least one home first.";
    return;
  }
  statusMsg.textContent = "Viewing request prepared! Lakeside Estate sales team can follow up.";
  shortlist = [];
  renderProperties();
  updateShortlistUI();
});

renderProperties();
updateShortlistUI();