// My first step is to create a prices object so that all my numbers live in one point, and save references to the html elements I'm going to read from or update

const prices = {
  small: 10,
  medium: 13,
  large: 16,
  extraLarge: 19,
  topping: 1.5,
  tax: 0.08
};

const form = document.getElementById("pizza-order-form");
const qtyInput = document.getElementById("pizza-qty");

const smallCrust = document.getElementById("crust-small");
const mediumCrust = document.getElementById("crust-medium");
const largeCrust = document.getElementById("crust-large");
const extraLargeCrust = document.getElementById("crust-extra-large");

const toppingsList = document.getElementById("toppings-list");
const toppingBoxes = document.getElementsByClassName("topping");
// This allows me to grab all the toppings in a list so I can loop through them

const custName = document.getElementById("cust-name");
const custEmail = document.getElementById("cust-email");
const custPhone = document.getElementById("cust-phone");
const custAddress = document.getElementById("cust-address");
const orderNotes = document.getElementById("order-notes");

const displayQty = document.getElementById("display-qty");
const displayCrust = document.getElementById("display-crust");
const displayToppings = document.getElementById("display-toppings");
const displaySubtotal = document.getElementById("display-subtotal");
const displayTax = document.getElementById("display-tax");
const displayTotal = document.getElementById("display-total");
const orderMessage = document.getElementById("order-message");

function loadToppings() {
  fetch("toppings.json")
    .then(function (response) {
      return response.json();
    })
    .then(function (toppingsData) {
      toppingsList.innerHTML = "";

      for (let i = 0; i < toppingsData.length; i++) {
        const topping = toppingsData[i];

        const label = document.createElement("label");
        label.className = "option-item";
        label.setAttribute("for", topping.id);

        const leftSpan = document.createElement("span");
        leftSpan.className = "option-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = topping.id;
        checkbox.className = "topping";
        checkbox.value = topping.name;
        checkbox.dataset.price = topping.price;

        const nameText = document.createTextNode(" " + topping.name);

        const priceSpan = document.createElement("span");
        priceSpan.textContent = "+$" + Number(topping.price).toFixed(2);

        leftSpan.appendChild(checkbox);
        leftSpan.appendChild(nameText);
        label.appendChild(leftSpan);
        label.appendChild(priceSpan);
        toppingsList.appendChild(label);
      }

      updateOrder();
    })
    .catch(function () {
      toppingsList.textContent = "Could not load toppings.";
    });
}

// My next step is reading quantity and crust size conditions, starting the updateOrder function, and using Number to turn the typed quantity into a number. Use if and else if conditions to figure out crust size and price

function updateOrder() {
  let qty = Number(qtyInput.value);
  if (qty < 1) {
    qty = 1;
  }

  let crustPrice = 0;
  let crustName = "";

  if (smallCrust.checked) {
    crustPrice = prices.small;
    crustName = "Small";
  } else if (mediumCrust.checked) {
    crustPrice = prices.medium;
    crustName = "Medium";
  } else if (largeCrust.checked) {
    crustPrice = prices.large;
    crustName = "Large";
  } else if (extraLargeCrust.checked) {
    crustPrice = prices.extraLarge;
    crustName = "Extra Large";
  }

  // My third step is to create an empty array for toppings and a running total topping cost. Using a for loop and if condition to check every checkbox

  const selectedToppings = [];
  let toppingsCost = 0;
  // Toppings cost starts at zero

  for (let i = 0; i < toppingBoxes.length; i++) {
    if (toppingBoxes[i].checked) {
      selectedToppings.push(toppingBoxes[i].value);
      const itemPrice = Number(toppingBoxes[i].dataset.price);
      if (itemPrice > 0) {
        toppingsCost = toppingsCost + itemPrice;
      } else {
        toppingsCost = toppingsCost + prices.topping;
      }
    }
  }
  // When toppingBoxes[i].checked is true, .push(...) adds that topping's name into selectedToppings, and toppingsCost increases by that topping's price

  // For the fourth step I'm going to calculate the single pizza cost, subtotal, and total with tax, then pack all customer, pizza, and price information into one customerOrder object

  const singlePizza = crustPrice + toppingsCost;
  const subtotal = singlePizza * qty;
  const taxAmount = subtotal * prices.tax;
  const total = subtotal + taxAmount;

  const customerOrder = {
    customer: {
      name: custName.value.trim(),
      email: custEmail.value.trim(),
      phone: custPhone.value.trim(),
      address: custAddress.value.trim(),
      notes: orderNotes.value.trim()
    },
    // .trim() removes accidental spaces at the start or end of text inputs
    pizza: {
      crust: crustName,
      toppings: selectedToppings,
      quantity: qty
    },
    pricing: {
      crustPrice: crustPrice,
      toppingsCost: toppingsCost,
      subtotal: subtotal,
      tax: taxAmount,
      total: total
    }
  };
  // Keeping customer, pizza, and pricing inside customerOrder keeps all order data organized in one object

  // For my fifth step we will update the order display on the page. Writing the values from customerOrder into the summary elements using .textContent, and using if/else condition when no toppings are selected

  displayQty.textContent = customerOrder.pizza.quantity;
  displayCrust.textContent = customerOrder.pizza.crust + " ($" + crustPrice.toFixed(2) + ")";

  displayToppings.innerHTML = "";
  if (customerOrder.pizza.toppings.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "None selected";
    displayToppings.appendChild(emptyItem);
  } else {
    for (let i = 0; i < customerOrder.pizza.toppings.length; i++) {
      const item = document.createElement("li");
      item.textContent = customerOrder.pizza.toppings[i];
      displayToppings.appendChild(item);
    }
  }

  displaySubtotal.textContent = "$" + customerOrder.pricing.subtotal.toFixed(2);
  displayTax.textContent = "$" + customerOrder.pricing.tax.toFixed(2);
  displayTotal.textContent = "$" + customerOrder.pricing.total.toFixed(2);
  // .toFixed(2) formats the total to two decimal places (like 14.04)

  return customerOrder;
}
// For my 6th step I'm adding event listeners so the order summary updates whenever the user changes an option or types a quantity, and call updateOrder once to set the starting display

form.addEventListener("change", function() {
    updateOrder();
});

qtyInput.addEventListener("input", function () {
    updateOrder();
});

form.addEventListener("reset", function () {
    orderMessage.textContent = "";
    setTimeout(function () {
        updateOrder();
    }, 0);
});

updateOrder();
loadToppings();

//For my 7th step, I'm validating the fields on form sumbission//

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const currentOrder = updateOrder();
    if (
        currentOrder.customer.name === "" ||
        currentOrder.customer.email === "" ||
        currentOrder.customer.phone === "" ||
        currentOrder.customer.address === ""
    ) {
    orderMessage.textContent = "Please fill in your name, email, phone, and address.";
  } else {
    orderMessage.textContent =
      "Thank you, " +
      currentOrder.customer.name +
      "! Order confirmed for " +
      currentOrder.pizza.quantity +
      " " +
      currentOrder.pizza.crust +
      " pizza(s). Total: $" +
      currentOrder.pricing.total.toFixed(2);
  }
});
