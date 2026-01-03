const container = document.getElementById("servicesContainer");
let currentCategory = "All";

function renderServices(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No services found.</p>";
    return;
  }

  list.forEach(service => {
    const card = document.createElement("div");
    card.className = "service-card";

    card.innerHTML = `
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <span class="provider">${service.category} • ${service.provider}</span>
    `;

    container.appendChild(card);
  });
}

function filterServices(category) {
  currentCategory = category;
  applyFilters();
}

function searchServices() {
  applyFilters();
}

function applyFilters() {
  const query = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  let filtered = services.filter(service => {
    const matchesCategory =
      currentCategory === "All" ||
      service.category === currentCategory;

    const matchesSearch =
      service.title.toLowerCase().includes(query) ||
      service.description.toLowerCase().includes(query) ||
      service.provider.toLowerCase().includes(query) ||
      service.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  renderServices(filtered);
}

// Load all services initially
renderServices(services);


