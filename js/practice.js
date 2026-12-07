// PART A: warm-up page (practice.html).

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const name = "Areebah";
const city = "Mississauga";
let visits = 0;

visits = visits + 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of places
const places = [
  "Mississauga",
  "Toronto",
  "Oakville",
  "Vaughan",
  "Scarborough"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}


// Task 4: Array of objects
const cafeItems = [
  { title: "Iced Spanish", category: "Drinks", price: 7 },
  { title: "Chocolate Croissant", category: "Snacks", price: 3 },
  { title: "Tuna Melt", category: "Meals", price: 11 },
  { title: "Cappuccino", category: "Drinks", price: 5 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}


// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total + item.price;
  }

  return total;
}

show(`Total price: $${totalPrice(cafeItems)}`);