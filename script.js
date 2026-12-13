const hamburgerBtn = document.getElementById("hamburger");
const menuLinks = document.getElementById("navLinks");

if (hamburgerBtn && menuLinks) {
  hamburgerBtn.addEventListener("click", function () {
    menuLinks.classList.toggle("active");
  });

  const navItems = document.querySelectorAll("#navLinks a");
  for (let i = 0; i < navItems.length; i++) {
    navItems[i].addEventListener("click", function () {
      menuLinks.classList.remove("active");
    });
  }
}

let slideIndex = 0;
const storySlides = document.querySelectorAll("#storySlides .slide");

function showStorySlide(index) {
  if (!storySlides.length) {
    return;
  }
  for (let i = 0; i < storySlides.length; i++) {
    storySlides[i].classList.remove("active");
  }
  slideIndex = (index + storySlides.length) % storySlides.length;
  storySlides[slideIndex].classList.add("active");
}

function changeSlide(step) {
  showStorySlide(slideIndex + step);
}

setInterval(function () {
  changeSlide(1);
}, 4000);

function scrollReviews(direction) {
  const track = document.getElementById("reviewsTrack");
  if (track) {
    track.scrollLeft = track.scrollLeft + (direction * 360);
  }
}

function setCookie(cookie_name, cookie_value, cookie_validity_in_days) {
  document.cookie = cookie_name + "=" + cookie_value + "; max-age=" + (cookie_validity_in_days * 86400) + "; path=/";
}

function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") {
      c = c.substring(1);
    }
    if (c.indexOf(name) === 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

let basketTotal = 0;
let basketListText = "";

function calculateCurrentPasticciotto() {
  let doughParts = document.getElementById("doughSelect").value.split("|");
  let fillingParts = document.getElementById("fillingSelect").value.split("|");
  let secondFillingParts = document.getElementById("secondFillingSelect").value.split("|");

  let doughName = doughParts[0];
  let doughPrice = parseFloat(doughParts[1]);

  let fillingName = fillingParts[0];
  let fillingPrice = parseFloat(fillingParts[1]);

  let secondFillingName = secondFillingParts[0];
  let secondFillingPrice = parseFloat(secondFillingParts[1]);

  let totalPrice = doughPrice + fillingPrice + secondFillingPrice;
  let baseTitle = doughName + " + " + fillingName;
  let extrasList = [];

  if (secondFillingName !== "None") {
    extrasList.push(secondFillingName);
  }
  if (document.getElementById("extraCoconut").checked) {
    totalPrice = totalPrice + 0.50;
    extrasList.push("Coconut flakes");
  }
  if (document.getElementById("extraSmarties").checked) {
    totalPrice = totalPrice + 0.60;
    extrasList.push("Smarties");
  }
  if (document.getElementById("extraDouble").checked) {
    totalPrice = totalPrice + 1.00;
    extrasList.push("Extra double filling");
  }
  if (document.getElementById("extraAlmonds").checked) {
    totalPrice = totalPrice + 0.60;
    extrasList.push("Roasted almonds");
  }
  if (document.getElementById("extraSugar").checked) {
    totalPrice = totalPrice + 0.20;
    extrasList.push("Cinnamon & icing sugar");
  }

  let extrasText = "No extra toppings selected";
  if (extrasList.length > 0) {
    extrasText = "Extras: " + extrasList.join(", ");
  }

  document.getElementById("previewTitle").innerHTML = baseTitle;
  document.getElementById("previewExtras").innerHTML = extrasText;
  document.getElementById("demo").innerHTML = "Current price: €" + totalPrice.toFixed(2);

  let fullDescription = baseTitle;
  if (extrasList.length > 0) {
    fullDescription = fullDescription + " (" + extrasList.join(", ") + ")";
  }

  return {
    description: fullDescription,
    price: totalPrice
  };
}

function addToBasket() {
  const item = calculateCurrentPasticciotto();
  const itemsEl = document.getElementById("basketItems");
  const totalEl = document.getElementById("basketTotal");
  const messageEl = document.getElementById("orderMessage");

  if (!item || !itemsEl || !totalEl) {
    return;
  }

  basketTotal = Math.round((basketTotal + item.price) * 100) / 100;

  if (basketListText === "") {
    basketListText = "• " + item.description + " — €" + item.price.toFixed(2);
  } else {
    basketListText = basketListText + "<br>• " + item.description + " — €" + item.price.toFixed(2);
  }

  itemsEl.innerHTML = basketListText;
  totalEl.innerHTML = "Total: €" + basketTotal.toFixed(2);

  if (messageEl) {
    messageEl.innerHTML = "";
  }

  setCookie("basket_total", basketTotal.toFixed(2), 7);
}

function clearBasket() {
  basketTotal = 0;
  basketListText = "";

  const itemsEl = document.getElementById("basketItems");
  const totalEl = document.getElementById("basketTotal");
  const messageEl = document.getElementById("orderMessage");

  if (itemsEl) {
    itemsEl.innerHTML = "No items in basket yet.";
  }
  if (totalEl) {
    totalEl.innerHTML = "Total: €0.00";
  }
  if (messageEl) {
    messageEl.innerHTML = "";
  }

  setCookie("basket_total", "0.00", 7);
}

function placeOrder() {
  const nameInput = document.getElementById("pickupName");
  const emailInput = document.getElementById("pickupEmail");
  const messageEl = document.getElementById("orderMessage");

  if (!messageEl) {
    return;
  }

  const customerName = nameInput ? nameInput.value.trim() : "";
  const customerEmail = emailInput ? emailInput.value.trim() : "";

  if (basketTotal === 0) {
    messageEl.innerHTML = "Your basket is empty. Add a pasticciotto first.";
    return;
  }

  if (customerName === "" || customerEmail === "" || !customerEmail.includes("@")) {
    messageEl.innerHTML = "Please enter your name and a valid email address so we can send confirmation.";
    return;
  }

 messageEl.innerHTML =
    "Done! Check your email (" + customerEmail + ") for confirmation.";

  setCookie("pickup_customer_email", customerEmail, 7);
}

function subscribeNewsletter() {
  let emailValue = document.getElementById("emailInput").value;
  if (emailValue === "") {
    document.getElementById("newsletterMessage").innerHTML = "Please enter an email address.";
  } else {
    document.getElementById("newsletterMessage").innerHTML = "Subscribed: " + emailValue;
    setCookie("newsletter_email", emailValue, 30);
  }
}

const doughSelect = document.getElementById("doughSelect");
const fillingSelect = document.getElementById("fillingSelect");
const secondFillingSelect = document.getElementById("secondFillingSelect");
const extraCoconut = document.getElementById("extraCoconut");
const extraSmarties = document.getElementById("extraSmarties");
const extraDouble = document.getElementById("extraDouble");
const extraAlmonds = document.getElementById("extraAlmonds");
const extraSugar = document.getElementById("extraSugar");
const addToBasketBtn = document.getElementById("addToBasketBtn");
const clearBasketBtn = document.getElementById("clearBasketBtn");
const orderNowBtn = document.getElementById("orderNowBtn");
const newsletterBtn = document.getElementById("newsletterBtn");

if (doughSelect) doughSelect.addEventListener("change", calculateCurrentPasticciotto);
if (fillingSelect) fillingSelect.addEventListener("change", calculateCurrentPasticciotto);
if (secondFillingSelect) secondFillingSelect.addEventListener("change", calculateCurrentPasticciotto);
if (extraCoconut) extraCoconut.addEventListener("change", calculateCurrentPasticciotto);
if (extraSmarties) extraSmarties.addEventListener("change", calculateCurrentPasticciotto);
if (extraDouble) extraDouble.addEventListener("change", calculateCurrentPasticciotto);
if (extraAlmonds) extraAlmonds.addEventListener("change", calculateCurrentPasticciotto);
if (extraSugar) extraSugar.addEventListener("change", calculateCurrentPasticciotto);
if (addToBasketBtn) addToBasketBtn.addEventListener("click", addToBasket);
if (clearBasketBtn) clearBasketBtn.addEventListener("click", clearBasket);
if (orderNowBtn) orderNowBtn.addEventListener("click", placeOrder);
if (newsletterBtn) newsletterBtn.addEventListener("click", subscribeNewsletter);