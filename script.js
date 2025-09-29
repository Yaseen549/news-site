// Fetch JSON data from file
async function fetchArticles() {
  try {
    const response = await fetch("code-test.json");
    if (!response.ok) {
      console.error("HTTP error:", response.status);
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching JSON:", error);
    return null;
  }
}

// Create a card element
function createCard(article, isFeatured = false) {
  const card = document.createElement("div");
  card.classList.add("card");

  const tag = document.createElement("div");
  tag.classList.add("tag");
  tag.textContent = article.primarySectionRouteName || "General";

  const headline = document.createElement("h2");
  headline.textContent = article.headline || "No Title";

  const img = document.createElement("img");
  img.src = article.thumbnail ? article.thumbnail.src : "";
  img.alt = article.thumbnail ? article.thumbnail.title : "Image";
  img.loading = "lazy";

  const description = document.createElement("p");
  description.textContent = article.standfirst || "";

  if (isFeatured) {
    card.append(tag, img, headline, description);
  } else {
    const body = document.createElement("div");
    body.classList.add("body");
    body.append(img, description);

    card.append(tag, headline, body);
  }

  return card;
}

// Load articles into the page
async function loadArticles() {
  const data = await fetchArticles();

  if (!data || !data.articles) {
    console.error("No articles found.");
    return;
  }

  const featuredContainer = document.getElementById("featured");
  const sideContainer = document.getElementById("sideGrid");

  // Clear previous content
  featuredContainer.innerHTML = "";
  sideContainer.innerHTML = "";

  data.articles.forEach((article, index) => {
    const card = createCard(article, index === 0);
    if (index === 0) {
      featuredContainer.appendChild(card);
    } else {
      sideContainer.appendChild(card);
    }
  });
}

// Load when page is ready
document.addEventListener("DOMContentLoaded", loadArticles);
