// Lab 7 & 8: Campus Cafe page (index.html).
// I used AI for coding assistance to clarify concepts and making sure I followed the lab instructions.

// PART B: CHANGE THE PAGE

// Change the heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

// Hide and show the note
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");

  if (note.classList.contains("d-none")) {
    noteBtn.textContent = "Show note";
    noteBtn.setAttribute("aria-expanded", "false");
  } else {
    noteBtn.textContent = "Hide note";
    noteBtn.setAttribute("aria-expanded", "true");
  }
});

// Light and dark mode
const themeBtn = document.querySelector("#themeBtn");
const html = document.querySelector("html");

themeBtn.addEventListener("click", function () {
  if (html.getAttribute("data-bs-theme") === "light") {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }
});

// PART C: CARDS FROM THE ARRAY

// Display the price label
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// Create one menu card
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <div class="card-body">
          <h2>${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button"
            class="btn-solid theme-primary save-btn"
            data-id="${item.id}"
            aria-pressed="false">Save</button>
        </div>
      </article>
    </div>
  `;
}

// Display all menu cards
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

// Save and unsave menu items
const savedCount = document.querySelector("#savedCount");
let saved = 0;

tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");

if (button) {
    button.classList.toggle("is-saved");

    if (button.classList.contains("is-saved")) {
      button.textContent = "Saved";
      button.setAttribute("aria-pressed", "true");
      saved = saved + 1;
    } else {
      button.textContent = "Save";
      button.setAttribute("aria-pressed", "false");
      saved = saved - 1;
    }

    savedCount.textContent = saved;
  }
});