const grid = document.getElementById("linkGrid");
const tabs = document.getElementById("tabs");
const input = document.getElementById("searchInput");
const empty = document.getElementById("emptyState");
const toast = document.getElementById("toast");

let activeCategory = "Tất cả";

const categories = ["Tất cả", ...Array.from(new Set(links.map((item) => item.category)))];

function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

function showAllMenu() {
  activeCategory = "Tất cả";
  input.value = "";
  renderTabs();
  renderLinks();
  scrollToMenu();
}

function findLinkByKeyword(keyword) {
  const lowerKeyword = keyword.toLowerCase();
  return links.find((item) => {
    const searchableText = [item.name, item.desc, item.category, item.tag].join(" ").toLowerCase();
    return searchableText.includes(lowerKeyword);
  });
}

function openLink(item) {
  showToast("Đang mở món link...");
  window.open(item.url, "_blank");
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderTabs() {
  tabs.innerHTML = categories.map((category) => `
    <button class="tab ${category === activeCategory ? "active" : ""}" data-category="${category}">
      ${category}
    </button>
  `).join("");

  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderTabs();
      renderLinks();
    });
  });
}

function renderLinks() {
  const keyword = input.value.trim().toLowerCase();

  const filtered = links.filter((item) => {
    const matchCategory = activeCategory === "Tất cả" || item.category === activeCategory;
    const searchableText = [item.name, item.desc, item.category, item.tag].join(" ").toLowerCase();
    const matchKeyword = searchableText.includes(keyword);
    return matchCategory && matchKeyword;
  });

  grid.innerHTML = filtered.map((item, index) => `
    <article class="dish" data-url="${item.url}" style="animation: rise .5s ${index * 0.04}s ease both">
      <div class="dish-icon">${item.icon}</div>
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <span class="tag">${item.tag}</span>
    </article>
  `).join("");

  empty.style.display = filtered.length ? "none" : "block";

  document.querySelectorAll(".dish").forEach((card) => {
    card.addEventListener("click", () => {
      openLink({ url: card.dataset.url });
    });
  });
}

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", (event) => {
    if (button.dataset.showAll === "true") {
      event.preventDefault();
      showAllMenu();
      return;
    }

    const target = document.getElementById(button.dataset.jump);
    target.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("[data-pick]").forEach((button) => {
  button.addEventListener("click", () => {
    const item = findLinkByKeyword(button.dataset.pick);

    if (!item) {
      showAllMenu();
      showToast("Chưa gắn link cho món này");
      return;
    }

    openLink(item);
  });
});

input.addEventListener("input", renderLinks);

document.getElementById("hotpotButton").addEventListener("click", showAllMenu);
document.getElementById("hotpotButton").addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    showAllMenu();
  }
});

document.getElementById("randomBtn").addEventListener("click", () => {
  const item = links[Math.floor(Math.random() * links.length)];
  input.value = item.name;
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  renderLinks();
  showToast("Hôm nay thử món: " + item.name);
});

renderTabs();
renderLinks();
