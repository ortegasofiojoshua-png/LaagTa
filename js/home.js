/* =========================================================
   1. DESTINATION DATA
========================================================= */

const destinations = [
  {
    name: "Dahilayan Adventure Park",
    category: "adventure",
    description:
      "An adventure destination known for outdoor activities and exciting attractions.",
    image: "images/destinations/dahilayan-adventure-park/entrance.jpg",
    link: "destinations/adventure/dahilayan-adventure-park.html",
  },
  {
    name: "Cowboy's Camp",
    category: "adventure",
    description:
      "A laid-back countryside spot with rustic ranch charm, open views, and fresh upland air.",
    image: "images/destinations/cowboy's-camp/1.jpg",
    link: "destinations/adventure/cowboy's-camp.html",
  },
  {
    name: "Del Monte Golf Course",
    category: "adventure",
    description:
      "A pine-lined 18-hole course offering breezy highland weather, green fairways, and a calm escape.",
    image: "images/destinations/del-monte-golf-course/3.jpg",
    link: "destinations/adventure/del-monte-golf-course.html",
  },
  {
    name: "KampoJuan Eco-Adventure Farm",
    category: "adventure",
    description:
      "An eco-adventure destination offering outdoor experiences and nature activities.",
    image: "images/destinations/kampojuan-eco-adventure-farm/1.jpg",
    link: "destinations/adventure/kampojuan-eco-adventure-farm.html",
  },
  {
    name: "Kumaykay River Farm",
    category: "nature",
    description:
      "A relaxing farm-to-table riverside getaway featuring botanical gardens, cozy cabins, and peaceful nature trails.",
    image: "images/destinations/kumaykay-river-farm/1.webp",
    link: "destinations/adventure/kumaykay-river-farm.html",
  },
  {
    name: "Ogaong View Deck",
    category: "adventure",
    description:
      "An upland overlook featuring wide canyon views, rolling hills, and cool highland breezes.",
    image: "images/destinations/ogaong-view-deck/1.jpg",
    link: "destinations/adventure/ogaong-view-deck.html",
  },
  {
    name: "Maluko View Deck",
    category: "adventure",
    description:
      "An adventure destination known for outdoor activities and exciting attractions.",
    image: "images/destinations/view-deck-maluko/1.jpg",
    link: "destinations/adventure/view-deck-maluko.html",
  },
  {
    name: "Del Monte Pineapple Plantation and Monument",
    category: "nature",
    description:
      "Wide pineapple fields and a historic marker celebrating Bukidnon's agricultural roots.",
    image: "images/destinations/del-monte-pineapple-plantation/1.jpg",
    link: "destinations/major-&-historical-places/del-monte-pineapple-plantation.html",
  },
  {
    name: "Bukidnon Provincial Hospital",
    category: "historical places",
    description:
      "A historical landmark associated with the area's healthcare facilities.",
    image: "images/destinations/bukidnon-provincial-hospital/1.jpg",
    link: "destinations/major-&-historical-places/bukidnon-provincial-hospital.html",
  },
  {
    name: "Our Lady of Perpetual Help Parish Church",
    category: "historical places",
    description:
      "A historical landmark associated with the area's religious heritage.",
    image: "images/destinations/church-of-our-lady-of-perpetual-help/1.png",
    link: "destinations/major-&-historical-places/church-of-our-lady-of-perpetual-help.html",
  },
  {
    name: "Del Monte Soccer Field",
    category: "historical places",
    description:
      "An expansive grassy pitch in Manolo Fortich known for lively games, fresh air, and sports events.",
    image: "images/destinations/del-monte-soccer-field/soccer.png",
    link: "destinations/major-&-historical-places/del-monte-soccer-field.html",
  },
  {
    name: "Manolo Fortich Municipal Hall",
    category: "historical places",
    description:
      "The central civic building of Manolo Fortich, representing local governance and town heritage.",
    image: "images/destinations/manolo-fortich-municipal-hall/municipal.png",
    link: "destinations/major-&-historical-places/manolo-fortich-municipal-hall.html",
  },
  {
    name: "Manolo Fortich Municipal Plaza",
    category: "historical places",
    local: true,
    description:
      "An inviting town square with open lawns, evening snacks, and everyday local life.",
    image: "images/destinations/manolo-municipal-plaza/plaza.png",
    link: "destinations/major-&-historical-places/manolo-fortich-municipal-plaza.html",
  },
  {
    name: "Our Lady of the Immaculate Conception Parish Church",
    category: "historical places",
    description:
      "A serene local church celebrating faith, heritage, and quiet reflection.",
    image: "images/destinations/immaculate-conception-church/church.png",
    link: "destinations/major-&-historical-places/our-lady-of-the-immaculate-conception-church.html",
  },
  {
    name: "Philippine Eagle Landmark",
    category: "historical places",
    description:
      "An elevated viewpoint offering sweeping mountain scenery and cool highland breezes.",
    image:
      "images/destinations/eagle-landmark-guilang-guilang/eagle-landmark2.png",
    link: "destinations/nature-&-landmarks/eagle-landmark-guilang-guilang.html",
  },
  {
    name: "General Douglas MacArthur Landmark",
    category: "historical places",
    description:
      "A historic marker set against scenic Bukidnon landscapes for sightseeing and heritage trips.",
    image: "images/destinations/macarthur-landmark/macarthur.png",
    link: "destinations/nature-&-landmarks/macarthur-landmark.html",
  },
  {
    name: "Mangima Heroes Shrine",
    category: "historical places",
    description:
      "A tranquil memorial honoring local courage amid natural greenery.",
    image: "images/destinations/mangima-heroes-shrine/4.jpg",
    link: "destinations/nature-&-landmarks/mangima-heroes-shrine.html",
  },
  {
    name: "Manolo Fortich Bus Terminal",
    category: "historical places",
    description:
      "The main transport hub in Manolo Fortich connecting commuters and visitors across Bukidnon.",
    image: "images/destinations/manolo-terminal/terminal.png",
    link: "destinations/major-&-historical-places/manoloTerminal.html",
  },
  {
    name: "Nasiklapan Falls",
    category: "nature",
    description:
      "A secluded waterfall surrounded by lush forest and cool, refreshing air.",
    image: "images/destinations/nasiklapan-falls/falls.png",
    link: "destinations/nature-&-landmarks/nasiklapan-falls.html",
  },
  {
    name: "Sumalsag Cave",
    category: "nature",
    description:
      "A cool, rocky cavern offering an exciting underground stop for nature explorers.",
    image: "images/destinations/sumalsag-cave/cave.png",
    link: "destinations/nature-&-landmarks/sumalsag-cave.html",
  },
];

/* =========================================================
   2. GLOBAL VARIABLES
========================================================= */

// HTML element where destination cards will be displayed
const destinationList = document.getElementById("destinationList");

// Default category when the homepage first loads
let activeCategory = "all";

/* =========================================================
   3. CATEGORY LABEL MAPPING
========================================================= */

function mapLabelToCategory(labelText) {
  const text = (labelText || "").trim().toLowerCase();

  if (text.includes("local")) return "local";
  if (text.includes("all")) return "all";
  if (text.includes("nature")) return "nature";
  if (text.includes("adventure")) return "adventure";
  if (text.includes("history")) return "historical places";

  return null;
}

/* =========================================================
   4. DESTINATION FILTERING
========================================================= */

function getFilteredDestinations(category = activeCategory, searchValue = "") {
  const query = searchValue.trim().toLowerCase();

  return destinations.filter((destination) => {
    // Check whether the destination matches the search
    const matchesSearch =
      destination.name.toLowerCase().includes(query) ||
      destination.description.toLowerCase().includes(query);

    if (!matchesSearch) return false;

    // Show only destinations marked as local
    if (category === "local") {
      return destination.local === true;
    }

    // Show every destination
    if (category === "all") {
      return true;
    }

    // Show historical places and landmarks
    if (category === "historical places") {
      return (
        destination.category === "historical places" ||
        destination.category === "landmarks"
      );
    }

    // Match the selected category
    return destination.category === category;
  });
}

/* =========================================================
   5. DISPLAY DESTINATION CARDS
========================================================= */

function displayDestinations(list) {
  // Stop if the destination container does not exist
  if (!destinationList) return;

  // Clear previously displayed destination cards
  destinationList.innerHTML = "";

  // Display a message when no destinations match
  if (list.length === 0) {
    destinationList.textContent = "No destinations found.";
    return;
  }

  // Generate a card for every matching destination
  list.forEach((destination) => {
    // Create the destination card container
    const card = document.createElement("div");
    card.className = "destination-card";

    /* -----------------------------------------
       5.1 DESTINATION IMAGE
    ----------------------------------------- */

    const image = document.createElement("img");

    image.src = destination.image;
    image.alt = destination.name;
    image.width = 250;
    image.loading = "lazy";

    /* -----------------------------------------
       5.2 IMAGE FALLBACK SYSTEM
    ----------------------------------------- */

    const dotIndex = destination.image.lastIndexOf(".");

    const basePath =
      dotIndex > -1 ? destination.image.slice(0, dotIndex) : destination.image;

    const candidates = [
      `${basePath}.jpg`,
      `${basePath}.png`,
      `${basePath}.avif`,
      `${basePath}.webp`,
    ];

    let fallbackIndex = 0;

    image.onerror = function () {
      // Try the next available image extension
      while (fallbackIndex < candidates.length) {
        const nextSrc = candidates[fallbackIndex++];

        if (nextSrc !== image.getAttribute("src")) {
          image.src = nextSrc;
          return;
        }
      }

      // Stop trying when all image formats fail
      image.onerror = null;
    };

    /* -----------------------------------------
       5.3 DESTINATION NAME
    ----------------------------------------- */

    const title = document.createElement("h3");
    title.textContent = destination.name;

    /* -----------------------------------------
       5.4 DESTINATION DESCRIPTION
    ----------------------------------------- */

    const description = document.createElement("p");
    description.textContent = destination.description;

    /* -----------------------------------------
       5.5 DESTINATION PAGE LINK
    ----------------------------------------- */

    const link = document.createElement("a");

    link.href = destination.link;
    link.textContent = "View Details";

    /* -----------------------------------------
       5.6 ASSEMBLE DESTINATION CARD
    ----------------------------------------- */

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(link);

    destinationList.appendChild(card);
  });
}

/* =========================================================
   6. APPLY FILTERS AND SEARCH
========================================================= */

function applyFilters() {
  // Get the search input element
  const searchInput = document.getElementById("searchInput");

  // Get the user's search text
  const searchValue = searchInput ? searchInput.value : "";

  // Filter and display the matching destinations
  displayDestinations(getFilteredDestinations(activeCategory, searchValue));
}

/* =========================================================
   7. UPDATE ACTIVE CATEGORY STYLES
========================================================= */

function updateActiveStates(category) {
  // Update sidebar navigation active states
  document.querySelectorAll(".side-link").forEach((link) => {
    const mapped = mapLabelToCategory(link.textContent);

    if (mapped) {
      link.classList.toggle("active", mapped === category);
    }
  });

  // Update category filter button selected states
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    const mapped = mapLabelToCategory(pill.textContent);

    pill.classList.toggle("selected", mapped === category);
  });
}

/* =========================================================
   8. SELECT DESTINATION CATEGORY
========================================================= */

function selectCategory(category) {
  // Stop if the category is invalid
  if (!category) return;

  // Update the currently selected category
  activeCategory = category;

  // Update navigation and filter button appearance
  updateActiveStates(category);

  // Refresh the displayed destination cards
  applyFilters();

  // Smoothly scroll to the destination section
  const destinationSection = document.getElementById("destinations");

  if (destinationSection) {
    destinationSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

/* =========================================================
   9. SIDEBAR NAVIGATION EVENTS
========================================================= */

document.querySelectorAll(".side-link").forEach((link) => {
  // Identify the category represented by the sidebar link
  const mappedCategory = mapLabelToCategory(link.textContent);

  if (mappedCategory) {
    // Listen for sidebar link clicks
    link.addEventListener("click", (event) => {
      // Prevent the default anchor navigation
      event.preventDefault();

      // Apply the selected category
      selectCategory(mappedCategory);
    });
  }
});

/* =========================================================
   10. CATEGORY FILTER BUTTON EVENTS
========================================================= */

document.querySelectorAll(".filter-pill").forEach((pill) => {
  // Identify the category represented by the filter button
  const mappedCategory = mapLabelToCategory(pill.textContent);

  if (mappedCategory) {
    // Listen for category button clicks
    pill.addEventListener("click", (event) => {
      // Prevent default anchor behavior
      event.preventDefault();

      // Apply the selected category
      selectCategory(mappedCategory);
    });
  }
});

/* =========================================================
   11. SEARCH BUTTON EVENT
========================================================= */

const searchButton = document.getElementById("searchButton");

if (searchButton) {
  searchButton.addEventListener("click", applyFilters);
}

/* =========================================================
   12. SEARCH INPUT EVENT
========================================================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
}

/* =========================================================
   13. INITIALIZE HOMEPAGE
========================================================= */

updateActiveStates(activeCategory);
applyFilters();
