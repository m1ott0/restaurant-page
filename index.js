"use strict";
(Array.isArray(self["webpackChunkrestaurant_page"]) ? self["webpackChunkrestaurant_page"] : (self["webpackChunkrestaurant_page"] = [])).push([["src-index-0"],{

/***/ "./src/assets/images/stars.png"
/*!*************************************!*\
  !*** ./src/assets/images/stars.png ***!
  \*************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "49d80c760eac4e348f26.png";

/***/ },

/***/ "./src/assets/images/sublime-açaí.png"
/*!********************************************!*\
  !*** ./src/assets/images/sublime-açaí.png ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "05115ac4b01a5a7f6cdc.png";

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _scripts_home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./scripts/home.js */ "./src/scripts/home.js");
/* harmony import */ var _scripts_menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./scripts/menu.js */ "./src/scripts/menu.js");
/* harmony import */ var _scripts_about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./scripts/about.js */ "./src/scripts/about.js");
// Imports





// DOM selections
const container = document.querySelector(".container")
const homeBtn = document.getElementById("home")
const homeImg = document.getElementById("brand-logo")
const homeName = document.getElementById("brand-name")
const menuBtn = document.getElementById("menu")
const menuOrderBtn = document.getElementById("order-button")
const aboutBtn = document.getElementById("about")

// Event listeners
homeBtn.addEventListener("click", _scripts_home_js__WEBPACK_IMPORTED_MODULE_0__.homePage)
homeImg.addEventListener("click", _scripts_home_js__WEBPACK_IMPORTED_MODULE_0__.homePage)
homeName.addEventListener("click", _scripts_home_js__WEBPACK_IMPORTED_MODULE_0__.homePage)
menuBtn.addEventListener("click", _scripts_menu_js__WEBPACK_IMPORTED_MODULE_1__.menuPage)
menuOrderBtn.addEventListener("click", _scripts_menu_js__WEBPACK_IMPORTED_MODULE_1__.menuPage)
container.addEventListener("click", (event) => {
  if (event.target.matches("#menu-button")) {
    (0,_scripts_menu_js__WEBPACK_IMPORTED_MODULE_1__.menuPage)()
  }
});
aboutBtn.addEventListener("click", _scripts_about_js__WEBPACK_IMPORTED_MODULE_2__.aboutPage)

/***/ },

/***/ "./src/scripts/about.js"
/*!******************************!*\
  !*** ./src/scripts/about.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   aboutPage: () => (/* binding */ aboutPage)
/* harmony export */ });
function aboutPage() {
  // DOM Selections
  const homeTitle = document.getElementById("home")
  const menuTitle = document.getElementById("menu")
  const aboutTitle = document.getElementById("about")
  const oldContentDiv = document.getElementById("content");
  const newContentDiv = document.createElement("div");
  newContentDiv.classList.add("about-content")
  newContentDiv.setAttribute("id", "content")

// Current page effect
  menuTitle.classList.remove("current")
  aboutTitle.classList.add("current")
  homeTitle.classList.remove("current")

// DOM selections

// DOM selections
const cardsDiv = document.createElement("div")
const card1 = document.createElement("div")
const card1Title = document.createElement("div")
const card1Desc = document.createElement("div")
const card2 = document.createElement("div")
const card2Title = document.createElement("div")
const card2Desc = document.createElement("div")
const card3 = document.createElement("div")
const card3Title = document.createElement("div")
const card3Desc = document.createElement("div")
const location = document.createElement("iframe")

// Appends
newContentDiv.append(cardsDiv, location)
cardsDiv.append(card1, card2, card3)
card1.append(card1Title, card1Desc)
card2.append(card2Title, card2Desc)
card3.append(card3Title, card3Desc)


// Styles
cardsDiv.classList.add("about-cards")
card1.classList.add("about-card")
card1Title.classList.add("card-title")
card1Desc.classList.add("card-desc")
card1Title.textContent = "Our Story"
card1Desc.textContent = "Sublime Açaí restaurant was founded in 2026, December 27th."
card2.classList.add("about-card")
card2Title.classList.add("card-title")
card2Desc.classList.add("card-desc")
card2Title.textContent = "Find Us"
card2Desc.textContent = "We're located at Av. Sete de Setembro, 8 – Centro, Manaus – AM, Brazil."
card3.classList.add("about-card")
card3Title.classList.add("card-title")
card3Desc.classList.add("card-desc")
card3Title.textContent = "Opening Hours"
card3Desc.textContent = "Monday – Saturday: 10 AM – 6 PM."
location.setAttribute("src", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127493.98656247434!2d-60.049504916769905!3d-3.044487480808849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c1bc8b37647b7%3A0x2b485c9ff765a9cc!2sManaus%2C%20AM!5e0!3m2!1spt-BR!2sbr!4v1798414685126!5m2!1spt-BR!2sbr")
location.setAttribute("loading", "lazy")
location.setAttribute("referrerpolicy", "strict-origin-when-cross-origin")
oldContentDiv.replaceWith(newContentDiv);
}



/***/ },

/***/ "./src/scripts/home.js"
/*!*****************************!*\
  !*** ./src/scripts/home.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   homePage: () => (/* binding */ homePage)
/* harmony export */ });
/* harmony import */ var _assets_images_stars_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../assets/images/stars.png */ "./src/assets/images/stars.png");
/* harmony import */ var _assets_images_sublime_a_a_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../assets/images/sublime-açaí.png */ "./src/assets/images/sublime-açaí.png");
// Image imports


// Homepage creation Function
function homePage() {
// DOM Selections
  const homeTitle = document.getElementById("home")
  const menuTitle = document.getElementById("menu")
  const aboutTitle = document.getElementById("about")
  const oldContentDiv = document.getElementById("content");
  const newContentDiv = document.createElement("div");
  const leftSideDiv = document.createElement("div");
  const leftSloganDiv1 = document.createElement("div");
  const leftSloganDiv2 = document.createElement("div");
  const leftSloganSpan1 = document.createElement("SPAN");
  const leftSloganSpan2 = document.createElement("SPAN");
  const leftDescDiv = document.createElement("div");
  const leftDescSpan = document.createElement("SPAN");
  const leftButton = document.createElement("button");
  const leftReviewDiv = document.createElement("div");
  const leftReviewImg = document.createElement("img");
  const leftReviewDescDiv = document.createElement("div");
  const leftReviewDataDiv1 = document.createElement("div");
  const leftReviewDataDiv2 = document.createElement("div");
  const rightImage = document.createElement("img");
  // Current page effect
  menuTitle.classList.remove("current")
  aboutTitle.classList.remove("current")
  homeTitle.classList.add("current")
  // Append children
  newContentDiv.append(leftSideDiv, rightImage);
  leftSideDiv.append(
    leftSloganDiv1,
    leftSloganDiv2,
    leftDescDiv,
    leftButton,
    leftReviewDiv,
  );
  leftReviewDiv.append(leftReviewImg, leftReviewDescDiv);
  leftReviewDescDiv.append(leftReviewDataDiv1, leftReviewDataDiv2);
  // Style elements
  newContentDiv.classList.add("home-content");
  newContentDiv.setAttribute("id", "content");
  leftSideDiv.classList.add("home-left");
  leftSloganDiv1.classList.add("sublime-slogan");
  leftSloganSpan1.style.color = "#2F942A";
  leftSloganSpan1.append("Fresh");
  leftSloganDiv1.append("Eat ", leftSloganSpan1);
  leftSloganDiv2.classList.add("sublime-slogan");
  leftSloganSpan2.style.color = "#5fd15a";
  leftSloganSpan2.append("Better");
  leftSloganDiv2.append("Live ", leftSloganSpan2);
  leftDescDiv.classList.add("sublime-description");
  leftDescSpan.classList.add("current");
  leftDescSpan.textContent = "Sublime Açaí";
  leftDescDiv.append(
    "Enjoy the taste of the traditional brazilian açaí at ",
    leftDescSpan,
    ", a comfortable and relaxing place to have unforgettable experiences.",
  );
  leftButton.setAttribute("id", "menu-button");
  leftButton.classList.add("catchy-button");
  leftButton.textContent = "MENU";
  leftReviewDiv.classList.add("home-review");
  leftReviewImg.src = _assets_images_stars_png__WEBPACK_IMPORTED_MODULE_0__;
  leftReviewImg.classList.add("stars");
  leftReviewDescDiv.classList.add("review-description");
  leftReviewDataDiv1.textContent = "4.9";
  leftReviewDataDiv2.textContent = "1,856 Google Reviews";
  rightImage.src = _assets_images_sublime_a_a_png__WEBPACK_IMPORTED_MODULE_1__;
  rightImage.setAttribute("id", "home-img");
  oldContentDiv.replaceWith(newContentDiv);
}



/***/ },

/***/ "./src/scripts/menu.js"
/*!*****************************!*\
  !*** ./src/scripts/menu.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   menuPage: () => (/* binding */ menuPage)
/* harmony export */ });
// Image imports
function menuPage() {
// DOM Selections
  const homeTitle = document.getElementById("home")
  const menuTitle = document.getElementById("menu")
  const aboutTitle = document.getElementById("about")
  const oldContentDiv = document.getElementById("content");
  const newContentDiv = document.createElement("div");
  newContentDiv.classList.add("menu-content")
  newContentDiv.setAttribute("id", "content")

// Current page effect
  menuTitle.classList.add("current")
  aboutTitle.classList.remove("current")
  homeTitle.classList.remove("current")
  
  // Section 1 DOM
  const section1Title = document.createElement("div");
  const section1Hr = document.createElement("hr");
  const section1cards = document.createElement("div");
  const section1card1 = document.createElement("div");
  const section1card1name = document.createElement("div");
  const section1card1price = document.createElement("div");
  const section1card2 = document.createElement("div");
  const section1card2name = document.createElement("div");
  const section1card2price = document.createElement("div");
  const section1card3 = document.createElement("div");
  const section1card3name = document.createElement("div");
  const section1card3price = document.createElement("div");
  section1Title.classList.add("section1-title")
  section1Title.textContent = "Sizes"
  section1cards.classList.add("section1-cards")
  section1card1.classList.add("card")
  section1card1name.classList.add("card-name")
  section1card1name.textContent = "Small (200ml)"
  section1card1price.classList.add("card-price")
  section1card1price.textContent = "$2.00"
  section1card2.classList.add("card")
  section1card2name.classList.add("card-name")
  section1card2name.textContent = "Medium (440ml)"
  section1card2price.classList.add("card-price")
  section1card2price.textContent = "$3.10"
  section1card3.classList.add("card")
  section1card3name.classList.add("card-name")
  section1card3name.textContent = "Large (770ml)"
  section1card3price.classList.add("card-price")
  section1card3price.textContent = "$4.30"
  section1cards.append(section1card1, section1card2, section1card3)
  section1card1.append(section1card1name, section1card1price)
  section1card2.append(section1card2name, section1card2price)
  section1card3.append(section1card3name, section1card3price)
  newContentDiv.append(section1Title, section1Hr, section1cards)

  // Section 2 DOM
  const section2Title = document.createElement("div");
  const section2Hr = document.createElement("hr");
  const section2cards = document.createElement("div");
  const section2card1 = document.createElement("div");
  const section2card1name = document.createElement("div");
  const section2card2 = document.createElement("div");
  const section2card2name = document.createElement("div");
  const section2card3 = document.createElement("div");
  const section2card3name = document.createElement("div");
  const section2card4 = document.createElement("div");
  const section2card4name = document.createElement("div");
  const section2card5 = document.createElement("div");
  const section2card5name = document.createElement("div");
  const section2card6 = document.createElement("div");
  const section2card6name = document.createElement("div");
  section2Title.classList.add("section2-title")
  section2Title.textContent = "Side Dishes (at most 3)"
  section2cards.classList.add("section2-cards")
  section2card1.classList.add("card")
  section2card1name.classList.add("card-name")
  section2card1name.textContent = "Banana"
  section2card2.classList.add("card")
  section2card2name.classList.add("card-name")
  section2card2name.textContent = "Paçoca"
  section2card3.classList.add("card")
  section2card3name.classList.add("card-name")
  section2card3name.textContent = "Confetti"
  section2card4.classList.add("card")
  section2card4name.classList.add("card-name")
  section2card4name.textContent = "Granola"
  section2card5.classList.add("card")
  section2card5name.classList.add("card-name")
  section2card5name.textContent = "Milk Cream"
  section2card6.classList.add("card")
  section2card6name.classList.add("card-name")
  section2card6name.textContent = "Cocoa Powder"
  section2cards.append(section2card1, section2card2, section2card3, section2card4, section2card5, section2card6)
  section2card1.append(section2card1name)
  section2card2.append(section2card2name)
  section2card3.append(section2card3name)
  section2card4.append(section2card4name)
  section2card5.append(section2card5name)
  section2card6.append(section2card6name)
  newContentDiv.append(section2Title, section2Hr, section2cards)

  // Section 3 DOM
  const section3Title = document.createElement("div");
  const section3Hr = document.createElement("hr");
  const section3cards = document.createElement("div");
  const section3card1 = document.createElement("div");
  const section3card1name = document.createElement("div");
  const section3card1price = document.createElement("div");
  const section3card2 = document.createElement("div");
  const section3card2name = document.createElement("div");
  const section3card2price = document.createElement("div");
  const section3card3 = document.createElement("div");
  const section3card3name = document.createElement("div");
  const section3card3price = document.createElement("div");
  section3Title.classList.add("section3-title")
  section3Title.textContent = "Extras"
  section3cards.classList.add("section1-cards")
  section3card1.classList.add("card")
  section3card1name.classList.add("card-name")
  section3card1name.textContent = "Strawberry"
  section3card1price.classList.add("card-price")
  section3card1price.textContent = "$1.50"
  section3card2.classList.add("card")
  section3card2name.classList.add("card-name")
  section3card2name.textContent = "Kiwi"
  section3card2price.classList.add("card-price")
  section3card2price.textContent = "$1.50"
  section3card3.classList.add("card")
  section3card3name.classList.add("card-name")
  section3card3name.textContent = "Chocolate"
  section3card3price.classList.add("card-price")
  section3card3price.textContent = "$2.20"
  section3cards.append(section3card1, section3card2, section3card3)
  section3card1.append(section3card1name, section3card1price)
  section3card2.append(section3card2name, section3card2price)
  section3card3.append(section3card3name, section3card3price)
  newContentDiv.append(section3Title, section3Hr, section3cards)
  oldContentDiv.replaceWith(newContentDiv);
}


/***/ }

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(moduleId))
/******/ var __webpack_exports__ = (__webpack_exec__("./src/index.js"));
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFDb0I7QUFDd0I7QUFDQTtBQUNFOztBQUU5QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0Esa0NBQWtDLHNEQUFRO0FBQzFDLGtDQUFrQyxzREFBUTtBQUMxQyxtQ0FBbUMsc0RBQVE7QUFDM0Msa0NBQWtDLHNEQUFRO0FBQzFDLHVDQUF1QyxzREFBUTtBQUMvQztBQUNBO0FBQ0EsSUFBSSwwREFBUTtBQUNaO0FBQ0EsQ0FBQztBQUNELG1DQUFtQyx3REFBUyxDOzs7Ozs7Ozs7Ozs7OztBQzFCNUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUMzREE7QUFDb0Q7QUFDTTtBQUMxRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHNCQUFzQixxREFBVTtBQUNoQztBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQiwyREFBUztBQUM1QjtBQUNBO0FBQ0E7QUFDb0I7Ozs7Ozs7Ozs7Ozs7OztBQ3pFcEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9pbmRleC5qcyIsIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvc2NyaXB0cy9hYm91dC5qcyIsIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvc2NyaXB0cy9ob21lLmpzIiwid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9zY3JpcHRzL21lbnUuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gSW1wb3J0c1xuaW1wb3J0IFwiLi9zdHlsZS5jc3NcIlxuaW1wb3J0IHsgaG9tZVBhZ2UgfSBmcm9tIFwiLi9zY3JpcHRzL2hvbWUuanNcIlxuaW1wb3J0IHsgbWVudVBhZ2UgfSBmcm9tIFwiLi9zY3JpcHRzL21lbnUuanNcIlxuaW1wb3J0IHsgYWJvdXRQYWdlIH0gZnJvbSBcIi4vc2NyaXB0cy9hYm91dC5qc1wiXG5cbi8vIERPTSBzZWxlY3Rpb25zXG5jb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmNvbnRhaW5lclwiKVxuY29uc3QgaG9tZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiaG9tZVwiKVxuY29uc3QgaG9tZUltZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYnJhbmQtbG9nb1wiKVxuY29uc3QgaG9tZU5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImJyYW5kLW5hbWVcIilcbmNvbnN0IG1lbnVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm1lbnVcIilcbmNvbnN0IG1lbnVPcmRlckJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwib3JkZXItYnV0dG9uXCIpXG5jb25zdCBhYm91dEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYWJvdXRcIilcblxuLy8gRXZlbnQgbGlzdGVuZXJzXG5ob21lQnRuLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBob21lUGFnZSlcbmhvbWVJbWcuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGhvbWVQYWdlKVxuaG9tZU5hbWUuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGhvbWVQYWdlKVxubWVudUJ0bi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgbWVudVBhZ2UpXG5tZW51T3JkZXJCdG4uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIG1lbnVQYWdlKVxuY29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcbiAgaWYgKGV2ZW50LnRhcmdldC5tYXRjaGVzKFwiI21lbnUtYnV0dG9uXCIpKSB7XG4gICAgbWVudVBhZ2UoKVxuICB9XG59KTtcbmFib3V0QnRuLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBhYm91dFBhZ2UpIiwiZnVuY3Rpb24gYWJvdXRQYWdlKCkge1xuICAvLyBET00gU2VsZWN0aW9uc1xuICBjb25zdCBob21lVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImhvbWVcIilcbiAgY29uc3QgbWVudVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJtZW51XCIpXG4gIGNvbnN0IGFib3V0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImFib3V0XCIpXG4gIGNvbnN0IG9sZENvbnRlbnREaXYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbnRlbnRcIik7XG4gIGNvbnN0IG5ld0NvbnRlbnREaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBuZXdDb250ZW50RGl2LmNsYXNzTGlzdC5hZGQoXCJhYm91dC1jb250ZW50XCIpXG4gIG5ld0NvbnRlbnREaXYuc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJjb250ZW50XCIpXG5cbi8vIEN1cnJlbnQgcGFnZSBlZmZlY3RcbiAgbWVudVRpdGxlLmNsYXNzTGlzdC5yZW1vdmUoXCJjdXJyZW50XCIpXG4gIGFib3V0VGl0bGUuY2xhc3NMaXN0LmFkZChcImN1cnJlbnRcIilcbiAgaG9tZVRpdGxlLmNsYXNzTGlzdC5yZW1vdmUoXCJjdXJyZW50XCIpXG5cbi8vIERPTSBzZWxlY3Rpb25zXG5cbi8vIERPTSBzZWxlY3Rpb25zXG5jb25zdCBjYXJkc0RpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbmNvbnN0IGNhcmQxID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuY29uc3QgY2FyZDFUaXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbmNvbnN0IGNhcmQxRGVzYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbmNvbnN0IGNhcmQyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuY29uc3QgY2FyZDJUaXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbmNvbnN0IGNhcmQyRGVzYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbmNvbnN0IGNhcmQzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuY29uc3QgY2FyZDNUaXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbmNvbnN0IGNhcmQzRGVzYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbmNvbnN0IGxvY2F0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImlmcmFtZVwiKVxuXG4vLyBBcHBlbmRzXG5uZXdDb250ZW50RGl2LmFwcGVuZChjYXJkc0RpdiwgbG9jYXRpb24pXG5jYXJkc0Rpdi5hcHBlbmQoY2FyZDEsIGNhcmQyLCBjYXJkMylcbmNhcmQxLmFwcGVuZChjYXJkMVRpdGxlLCBjYXJkMURlc2MpXG5jYXJkMi5hcHBlbmQoY2FyZDJUaXRsZSwgY2FyZDJEZXNjKVxuY2FyZDMuYXBwZW5kKGNhcmQzVGl0bGUsIGNhcmQzRGVzYylcblxuXG4vLyBTdHlsZXNcbmNhcmRzRGl2LmNsYXNzTGlzdC5hZGQoXCJhYm91dC1jYXJkc1wiKVxuY2FyZDEuY2xhc3NMaXN0LmFkZChcImFib3V0LWNhcmRcIilcbmNhcmQxVGl0bGUuY2xhc3NMaXN0LmFkZChcImNhcmQtdGl0bGVcIilcbmNhcmQxRGVzYy5jbGFzc0xpc3QuYWRkKFwiY2FyZC1kZXNjXCIpXG5jYXJkMVRpdGxlLnRleHRDb250ZW50ID0gXCJPdXIgU3RvcnlcIlxuY2FyZDFEZXNjLnRleHRDb250ZW50ID0gXCJTdWJsaW1lIEHDp2HDrSByZXN0YXVyYW50IHdhcyBmb3VuZGVkIGluIDIwMjYsIERlY2VtYmVyIDI3dGguXCJcbmNhcmQyLmNsYXNzTGlzdC5hZGQoXCJhYm91dC1jYXJkXCIpXG5jYXJkMlRpdGxlLmNsYXNzTGlzdC5hZGQoXCJjYXJkLXRpdGxlXCIpXG5jYXJkMkRlc2MuY2xhc3NMaXN0LmFkZChcImNhcmQtZGVzY1wiKVxuY2FyZDJUaXRsZS50ZXh0Q29udGVudCA9IFwiRmluZCBVc1wiXG5jYXJkMkRlc2MudGV4dENvbnRlbnQgPSBcIldlJ3JlIGxvY2F0ZWQgYXQgQXYuIFNldGUgZGUgU2V0ZW1icm8sIDgg4oCTIENlbnRybywgTWFuYXVzIOKAkyBBTSwgQnJhemlsLlwiXG5jYXJkMy5jbGFzc0xpc3QuYWRkKFwiYWJvdXQtY2FyZFwiKVxuY2FyZDNUaXRsZS5jbGFzc0xpc3QuYWRkKFwiY2FyZC10aXRsZVwiKVxuY2FyZDNEZXNjLmNsYXNzTGlzdC5hZGQoXCJjYXJkLWRlc2NcIilcbmNhcmQzVGl0bGUudGV4dENvbnRlbnQgPSBcIk9wZW5pbmcgSG91cnNcIlxuY2FyZDNEZXNjLnRleHRDb250ZW50ID0gXCJNb25kYXkg4oCTIFNhdHVyZGF5OiAxMCBBTSDigJMgNiBQTS5cIlxubG9jYXRpb24uc2V0QXR0cmlidXRlKFwic3JjXCIsIFwiaHR0cHM6Ly93d3cuZ29vZ2xlLmNvbS9tYXBzL2VtYmVkP3BiPSExbTE4ITFtMTIhMW0zITFkMTI3NDkzLjk4NjU2MjQ3NDM0ITJkLTYwLjA0OTUwNDkxNjc2OTkwNSEzZC0zLjA0NDQ4NzQ4MDgwODg0OSEybTMhMWYwITJmMCEzZjAhM20yITFpMTAyNCEyaTc2OCE0ZjEzLjEhM20zITFtMiExczB4OTI2YzFiYzhiMzc2NDdiNyUzQTB4MmI0ODVjOWZmNzY1YTljYyEyc01hbmF1cyUyQyUyMEFNITVlMCEzbTIhMXNwdC1CUiEyc2JyITR2MTc5ODQxNDY4NTEyNiE1bTIhMXNwdC1CUiEyc2JyXCIpXG5sb2NhdGlvbi5zZXRBdHRyaWJ1dGUoXCJsb2FkaW5nXCIsIFwibGF6eVwiKVxubG9jYXRpb24uc2V0QXR0cmlidXRlKFwicmVmZXJyZXJwb2xpY3lcIiwgXCJzdHJpY3Qtb3JpZ2luLXdoZW4tY3Jvc3Mtb3JpZ2luXCIpXG5vbGRDb250ZW50RGl2LnJlcGxhY2VXaXRoKG5ld0NvbnRlbnREaXYpO1xufVxuXG5leHBvcnQgeyBhYm91dFBhZ2UgfSIsIi8vIEltYWdlIGltcG9ydHNcbmltcG9ydCBzdGFyc0ltYWdlIGZyb20gXCIuLi9hc3NldHMvaW1hZ2VzL3N0YXJzLnBuZ1wiO1xuaW1wb3J0IGFjYWlJbWFnZSBmcm9tIFwiLi4vYXNzZXRzL2ltYWdlcy9zdWJsaW1lLWHDp2HDrS5wbmdcIjtcbi8vIEhvbWVwYWdlIGNyZWF0aW9uIEZ1bmN0aW9uXG5mdW5jdGlvbiBob21lUGFnZSgpIHtcbi8vIERPTSBTZWxlY3Rpb25zXG4gIGNvbnN0IGhvbWVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiaG9tZVwiKVxuICBjb25zdCBtZW51VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm1lbnVcIilcbiAgY29uc3QgYWJvdXRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYWJvdXRcIilcbiAgY29uc3Qgb2xkQ29udGVudERpdiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiY29udGVudFwiKTtcbiAgY29uc3QgbmV3Q29udGVudERpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IGxlZnRTaWRlRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3QgbGVmdFNsb2dhbkRpdjEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBsZWZ0U2xvZ2FuRGl2MiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IGxlZnRTbG9nYW5TcGFuMSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJTUEFOXCIpO1xuICBjb25zdCBsZWZ0U2xvZ2FuU3BhbjIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiU1BBTlwiKTtcbiAgY29uc3QgbGVmdERlc2NEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBsZWZ0RGVzY1NwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiU1BBTlwiKTtcbiAgY29uc3QgbGVmdEJ1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIik7XG4gIGNvbnN0IGxlZnRSZXZpZXdEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBsZWZ0UmV2aWV3SW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgY29uc3QgbGVmdFJldmlld0Rlc2NEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBsZWZ0UmV2aWV3RGF0YURpdjEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBsZWZ0UmV2aWV3RGF0YURpdjIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCByaWdodEltYWdlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgLy8gQ3VycmVudCBwYWdlIGVmZmVjdFxuICBtZW51VGl0bGUuY2xhc3NMaXN0LnJlbW92ZShcImN1cnJlbnRcIilcbiAgYWJvdXRUaXRsZS5jbGFzc0xpc3QucmVtb3ZlKFwiY3VycmVudFwiKVxuICBob21lVGl0bGUuY2xhc3NMaXN0LmFkZChcImN1cnJlbnRcIilcbiAgLy8gQXBwZW5kIGNoaWxkcmVuXG4gIG5ld0NvbnRlbnREaXYuYXBwZW5kKGxlZnRTaWRlRGl2LCByaWdodEltYWdlKTtcbiAgbGVmdFNpZGVEaXYuYXBwZW5kKFxuICAgIGxlZnRTbG9nYW5EaXYxLFxuICAgIGxlZnRTbG9nYW5EaXYyLFxuICAgIGxlZnREZXNjRGl2LFxuICAgIGxlZnRCdXR0b24sXG4gICAgbGVmdFJldmlld0RpdixcbiAgKTtcbiAgbGVmdFJldmlld0Rpdi5hcHBlbmQobGVmdFJldmlld0ltZywgbGVmdFJldmlld0Rlc2NEaXYpO1xuICBsZWZ0UmV2aWV3RGVzY0Rpdi5hcHBlbmQobGVmdFJldmlld0RhdGFEaXYxLCBsZWZ0UmV2aWV3RGF0YURpdjIpO1xuICAvLyBTdHlsZSBlbGVtZW50c1xuICBuZXdDb250ZW50RGl2LmNsYXNzTGlzdC5hZGQoXCJob21lLWNvbnRlbnRcIik7XG4gIG5ld0NvbnRlbnREaXYuc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJjb250ZW50XCIpO1xuICBsZWZ0U2lkZURpdi5jbGFzc0xpc3QuYWRkKFwiaG9tZS1sZWZ0XCIpO1xuICBsZWZ0U2xvZ2FuRGl2MS5jbGFzc0xpc3QuYWRkKFwic3VibGltZS1zbG9nYW5cIik7XG4gIGxlZnRTbG9nYW5TcGFuMS5zdHlsZS5jb2xvciA9IFwiIzJGOTQyQVwiO1xuICBsZWZ0U2xvZ2FuU3BhbjEuYXBwZW5kKFwiRnJlc2hcIik7XG4gIGxlZnRTbG9nYW5EaXYxLmFwcGVuZChcIkVhdCBcIiwgbGVmdFNsb2dhblNwYW4xKTtcbiAgbGVmdFNsb2dhbkRpdjIuY2xhc3NMaXN0LmFkZChcInN1YmxpbWUtc2xvZ2FuXCIpO1xuICBsZWZ0U2xvZ2FuU3BhbjIuc3R5bGUuY29sb3IgPSBcIiM1ZmQxNWFcIjtcbiAgbGVmdFNsb2dhblNwYW4yLmFwcGVuZChcIkJldHRlclwiKTtcbiAgbGVmdFNsb2dhbkRpdjIuYXBwZW5kKFwiTGl2ZSBcIiwgbGVmdFNsb2dhblNwYW4yKTtcbiAgbGVmdERlc2NEaXYuY2xhc3NMaXN0LmFkZChcInN1YmxpbWUtZGVzY3JpcHRpb25cIik7XG4gIGxlZnREZXNjU3Bhbi5jbGFzc0xpc3QuYWRkKFwiY3VycmVudFwiKTtcbiAgbGVmdERlc2NTcGFuLnRleHRDb250ZW50ID0gXCJTdWJsaW1lIEHDp2HDrVwiO1xuICBsZWZ0RGVzY0Rpdi5hcHBlbmQoXG4gICAgXCJFbmpveSB0aGUgdGFzdGUgb2YgdGhlIHRyYWRpdGlvbmFsIGJyYXppbGlhbiBhw6dhw60gYXQgXCIsXG4gICAgbGVmdERlc2NTcGFuLFxuICAgIFwiLCBhIGNvbWZvcnRhYmxlIGFuZCByZWxheGluZyBwbGFjZSB0byBoYXZlIHVuZm9yZ2V0dGFibGUgZXhwZXJpZW5jZXMuXCIsXG4gICk7XG4gIGxlZnRCdXR0b24uc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJtZW51LWJ1dHRvblwiKTtcbiAgbGVmdEJ1dHRvbi5jbGFzc0xpc3QuYWRkKFwiY2F0Y2h5LWJ1dHRvblwiKTtcbiAgbGVmdEJ1dHRvbi50ZXh0Q29udGVudCA9IFwiTUVOVVwiO1xuICBsZWZ0UmV2aWV3RGl2LmNsYXNzTGlzdC5hZGQoXCJob21lLXJldmlld1wiKTtcbiAgbGVmdFJldmlld0ltZy5zcmMgPSBzdGFyc0ltYWdlO1xuICBsZWZ0UmV2aWV3SW1nLmNsYXNzTGlzdC5hZGQoXCJzdGFyc1wiKTtcbiAgbGVmdFJldmlld0Rlc2NEaXYuY2xhc3NMaXN0LmFkZChcInJldmlldy1kZXNjcmlwdGlvblwiKTtcbiAgbGVmdFJldmlld0RhdGFEaXYxLnRleHRDb250ZW50ID0gXCI0LjlcIjtcbiAgbGVmdFJldmlld0RhdGFEaXYyLnRleHRDb250ZW50ID0gXCIxLDg1NiBHb29nbGUgUmV2aWV3c1wiO1xuICByaWdodEltYWdlLnNyYyA9IGFjYWlJbWFnZTtcbiAgcmlnaHRJbWFnZS5zZXRBdHRyaWJ1dGUoXCJpZFwiLCBcImhvbWUtaW1nXCIpO1xuICBvbGRDb250ZW50RGl2LnJlcGxhY2VXaXRoKG5ld0NvbnRlbnREaXYpO1xufVxuZXhwb3J0IHsgaG9tZVBhZ2UgfTtcbiIsIi8vIEltYWdlIGltcG9ydHNcbmZ1bmN0aW9uIG1lbnVQYWdlKCkge1xuLy8gRE9NIFNlbGVjdGlvbnNcbiAgY29uc3QgaG9tZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJob21lXCIpXG4gIGNvbnN0IG1lbnVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibWVudVwiKVxuICBjb25zdCBhYm91dFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJhYm91dFwiKVxuICBjb25zdCBvbGRDb250ZW50RGl2ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjb250ZW50XCIpO1xuICBjb25zdCBuZXdDb250ZW50RGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgbmV3Q29udGVudERpdi5jbGFzc0xpc3QuYWRkKFwibWVudS1jb250ZW50XCIpXG4gIG5ld0NvbnRlbnREaXYuc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJjb250ZW50XCIpXG5cbi8vIEN1cnJlbnQgcGFnZSBlZmZlY3RcbiAgbWVudVRpdGxlLmNsYXNzTGlzdC5hZGQoXCJjdXJyZW50XCIpXG4gIGFib3V0VGl0bGUuY2xhc3NMaXN0LnJlbW92ZShcImN1cnJlbnRcIilcbiAgaG9tZVRpdGxlLmNsYXNzTGlzdC5yZW1vdmUoXCJjdXJyZW50XCIpXG4gIFxuICAvLyBTZWN0aW9uIDEgRE9NXG4gIGNvbnN0IHNlY3Rpb24xVGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBzZWN0aW9uMUhyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImhyXCIpO1xuICBjb25zdCBzZWN0aW9uMWNhcmRzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjFjYXJkMSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24xY2FyZDFuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjFjYXJkMXByaWNlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjFjYXJkMiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24xY2FyZDJuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjFjYXJkMnByaWNlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjFjYXJkMyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24xY2FyZDNuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjFjYXJkM3ByaWNlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgc2VjdGlvbjFUaXRsZS5jbGFzc0xpc3QuYWRkKFwic2VjdGlvbjEtdGl0bGVcIilcbiAgc2VjdGlvbjFUaXRsZS50ZXh0Q29udGVudCA9IFwiU2l6ZXNcIlxuICBzZWN0aW9uMWNhcmRzLmNsYXNzTGlzdC5hZGQoXCJzZWN0aW9uMS1jYXJkc1wiKVxuICBzZWN0aW9uMWNhcmQxLmNsYXNzTGlzdC5hZGQoXCJjYXJkXCIpXG4gIHNlY3Rpb24xY2FyZDFuYW1lLmNsYXNzTGlzdC5hZGQoXCJjYXJkLW5hbWVcIilcbiAgc2VjdGlvbjFjYXJkMW5hbWUudGV4dENvbnRlbnQgPSBcIlNtYWxsICgyMDBtbClcIlxuICBzZWN0aW9uMWNhcmQxcHJpY2UuY2xhc3NMaXN0LmFkZChcImNhcmQtcHJpY2VcIilcbiAgc2VjdGlvbjFjYXJkMXByaWNlLnRleHRDb250ZW50ID0gXCIkMi4wMFwiXG4gIHNlY3Rpb24xY2FyZDIuY2xhc3NMaXN0LmFkZChcImNhcmRcIilcbiAgc2VjdGlvbjFjYXJkMm5hbWUuY2xhc3NMaXN0LmFkZChcImNhcmQtbmFtZVwiKVxuICBzZWN0aW9uMWNhcmQybmFtZS50ZXh0Q29udGVudCA9IFwiTWVkaXVtICg0NDBtbClcIlxuICBzZWN0aW9uMWNhcmQycHJpY2UuY2xhc3NMaXN0LmFkZChcImNhcmQtcHJpY2VcIilcbiAgc2VjdGlvbjFjYXJkMnByaWNlLnRleHRDb250ZW50ID0gXCIkMy4xMFwiXG4gIHNlY3Rpb24xY2FyZDMuY2xhc3NMaXN0LmFkZChcImNhcmRcIilcbiAgc2VjdGlvbjFjYXJkM25hbWUuY2xhc3NMaXN0LmFkZChcImNhcmQtbmFtZVwiKVxuICBzZWN0aW9uMWNhcmQzbmFtZS50ZXh0Q29udGVudCA9IFwiTGFyZ2UgKDc3MG1sKVwiXG4gIHNlY3Rpb24xY2FyZDNwcmljZS5jbGFzc0xpc3QuYWRkKFwiY2FyZC1wcmljZVwiKVxuICBzZWN0aW9uMWNhcmQzcHJpY2UudGV4dENvbnRlbnQgPSBcIiQ0LjMwXCJcbiAgc2VjdGlvbjFjYXJkcy5hcHBlbmQoc2VjdGlvbjFjYXJkMSwgc2VjdGlvbjFjYXJkMiwgc2VjdGlvbjFjYXJkMylcbiAgc2VjdGlvbjFjYXJkMS5hcHBlbmQoc2VjdGlvbjFjYXJkMW5hbWUsIHNlY3Rpb24xY2FyZDFwcmljZSlcbiAgc2VjdGlvbjFjYXJkMi5hcHBlbmQoc2VjdGlvbjFjYXJkMm5hbWUsIHNlY3Rpb24xY2FyZDJwcmljZSlcbiAgc2VjdGlvbjFjYXJkMy5hcHBlbmQoc2VjdGlvbjFjYXJkM25hbWUsIHNlY3Rpb24xY2FyZDNwcmljZSlcbiAgbmV3Q29udGVudERpdi5hcHBlbmQoc2VjdGlvbjFUaXRsZSwgc2VjdGlvbjFIciwgc2VjdGlvbjFjYXJkcylcblxuICAvLyBTZWN0aW9uIDIgRE9NXG4gIGNvbnN0IHNlY3Rpb24yVGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBzZWN0aW9uMkhyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImhyXCIpO1xuICBjb25zdCBzZWN0aW9uMmNhcmRzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjJjYXJkMSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24yY2FyZDFuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjJjYXJkMiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24yY2FyZDJuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjJjYXJkMyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24yY2FyZDNuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjJjYXJkNCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24yY2FyZDRuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjJjYXJkNSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24yY2FyZDVuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjJjYXJkNiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24yY2FyZDZuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgc2VjdGlvbjJUaXRsZS5jbGFzc0xpc3QuYWRkKFwic2VjdGlvbjItdGl0bGVcIilcbiAgc2VjdGlvbjJUaXRsZS50ZXh0Q29udGVudCA9IFwiU2lkZSBEaXNoZXMgKGF0IG1vc3QgMylcIlxuICBzZWN0aW9uMmNhcmRzLmNsYXNzTGlzdC5hZGQoXCJzZWN0aW9uMi1jYXJkc1wiKVxuICBzZWN0aW9uMmNhcmQxLmNsYXNzTGlzdC5hZGQoXCJjYXJkXCIpXG4gIHNlY3Rpb24yY2FyZDFuYW1lLmNsYXNzTGlzdC5hZGQoXCJjYXJkLW5hbWVcIilcbiAgc2VjdGlvbjJjYXJkMW5hbWUudGV4dENvbnRlbnQgPSBcIkJhbmFuYVwiXG4gIHNlY3Rpb24yY2FyZDIuY2xhc3NMaXN0LmFkZChcImNhcmRcIilcbiAgc2VjdGlvbjJjYXJkMm5hbWUuY2xhc3NMaXN0LmFkZChcImNhcmQtbmFtZVwiKVxuICBzZWN0aW9uMmNhcmQybmFtZS50ZXh0Q29udGVudCA9IFwiUGHDp29jYVwiXG4gIHNlY3Rpb24yY2FyZDMuY2xhc3NMaXN0LmFkZChcImNhcmRcIilcbiAgc2VjdGlvbjJjYXJkM25hbWUuY2xhc3NMaXN0LmFkZChcImNhcmQtbmFtZVwiKVxuICBzZWN0aW9uMmNhcmQzbmFtZS50ZXh0Q29udGVudCA9IFwiQ29uZmV0dGlcIlxuICBzZWN0aW9uMmNhcmQ0LmNsYXNzTGlzdC5hZGQoXCJjYXJkXCIpXG4gIHNlY3Rpb24yY2FyZDRuYW1lLmNsYXNzTGlzdC5hZGQoXCJjYXJkLW5hbWVcIilcbiAgc2VjdGlvbjJjYXJkNG5hbWUudGV4dENvbnRlbnQgPSBcIkdyYW5vbGFcIlxuICBzZWN0aW9uMmNhcmQ1LmNsYXNzTGlzdC5hZGQoXCJjYXJkXCIpXG4gIHNlY3Rpb24yY2FyZDVuYW1lLmNsYXNzTGlzdC5hZGQoXCJjYXJkLW5hbWVcIilcbiAgc2VjdGlvbjJjYXJkNW5hbWUudGV4dENvbnRlbnQgPSBcIk1pbGsgQ3JlYW1cIlxuICBzZWN0aW9uMmNhcmQ2LmNsYXNzTGlzdC5hZGQoXCJjYXJkXCIpXG4gIHNlY3Rpb24yY2FyZDZuYW1lLmNsYXNzTGlzdC5hZGQoXCJjYXJkLW5hbWVcIilcbiAgc2VjdGlvbjJjYXJkNm5hbWUudGV4dENvbnRlbnQgPSBcIkNvY29hIFBvd2RlclwiXG4gIHNlY3Rpb24yY2FyZHMuYXBwZW5kKHNlY3Rpb24yY2FyZDEsIHNlY3Rpb24yY2FyZDIsIHNlY3Rpb24yY2FyZDMsIHNlY3Rpb24yY2FyZDQsIHNlY3Rpb24yY2FyZDUsIHNlY3Rpb24yY2FyZDYpXG4gIHNlY3Rpb24yY2FyZDEuYXBwZW5kKHNlY3Rpb24yY2FyZDFuYW1lKVxuICBzZWN0aW9uMmNhcmQyLmFwcGVuZChzZWN0aW9uMmNhcmQybmFtZSlcbiAgc2VjdGlvbjJjYXJkMy5hcHBlbmQoc2VjdGlvbjJjYXJkM25hbWUpXG4gIHNlY3Rpb24yY2FyZDQuYXBwZW5kKHNlY3Rpb24yY2FyZDRuYW1lKVxuICBzZWN0aW9uMmNhcmQ1LmFwcGVuZChzZWN0aW9uMmNhcmQ1bmFtZSlcbiAgc2VjdGlvbjJjYXJkNi5hcHBlbmQoc2VjdGlvbjJjYXJkNm5hbWUpXG4gIG5ld0NvbnRlbnREaXYuYXBwZW5kKHNlY3Rpb24yVGl0bGUsIHNlY3Rpb24ySHIsIHNlY3Rpb24yY2FyZHMpXG5cbiAgLy8gU2VjdGlvbiAzIERPTVxuICBjb25zdCBzZWN0aW9uM1RpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3Qgc2VjdGlvbjNIciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoclwiKTtcbiAgY29uc3Qgc2VjdGlvbjNjYXJkcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24zY2FyZDEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBzZWN0aW9uM2NhcmQxbmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24zY2FyZDFwcmljZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24zY2FyZDIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBzZWN0aW9uM2NhcmQybmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24zY2FyZDJwcmljZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24zY2FyZDMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBzZWN0aW9uM2NhcmQzbmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGNvbnN0IHNlY3Rpb24zY2FyZDNwcmljZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIHNlY3Rpb24zVGl0bGUuY2xhc3NMaXN0LmFkZChcInNlY3Rpb24zLXRpdGxlXCIpXG4gIHNlY3Rpb24zVGl0bGUudGV4dENvbnRlbnQgPSBcIkV4dHJhc1wiXG4gIHNlY3Rpb24zY2FyZHMuY2xhc3NMaXN0LmFkZChcInNlY3Rpb24xLWNhcmRzXCIpXG4gIHNlY3Rpb24zY2FyZDEuY2xhc3NMaXN0LmFkZChcImNhcmRcIilcbiAgc2VjdGlvbjNjYXJkMW5hbWUuY2xhc3NMaXN0LmFkZChcImNhcmQtbmFtZVwiKVxuICBzZWN0aW9uM2NhcmQxbmFtZS50ZXh0Q29udGVudCA9IFwiU3RyYXdiZXJyeVwiXG4gIHNlY3Rpb24zY2FyZDFwcmljZS5jbGFzc0xpc3QuYWRkKFwiY2FyZC1wcmljZVwiKVxuICBzZWN0aW9uM2NhcmQxcHJpY2UudGV4dENvbnRlbnQgPSBcIiQxLjUwXCJcbiAgc2VjdGlvbjNjYXJkMi5jbGFzc0xpc3QuYWRkKFwiY2FyZFwiKVxuICBzZWN0aW9uM2NhcmQybmFtZS5jbGFzc0xpc3QuYWRkKFwiY2FyZC1uYW1lXCIpXG4gIHNlY3Rpb24zY2FyZDJuYW1lLnRleHRDb250ZW50ID0gXCJLaXdpXCJcbiAgc2VjdGlvbjNjYXJkMnByaWNlLmNsYXNzTGlzdC5hZGQoXCJjYXJkLXByaWNlXCIpXG4gIHNlY3Rpb24zY2FyZDJwcmljZS50ZXh0Q29udGVudCA9IFwiJDEuNTBcIlxuICBzZWN0aW9uM2NhcmQzLmNsYXNzTGlzdC5hZGQoXCJjYXJkXCIpXG4gIHNlY3Rpb24zY2FyZDNuYW1lLmNsYXNzTGlzdC5hZGQoXCJjYXJkLW5hbWVcIilcbiAgc2VjdGlvbjNjYXJkM25hbWUudGV4dENvbnRlbnQgPSBcIkNob2NvbGF0ZVwiXG4gIHNlY3Rpb24zY2FyZDNwcmljZS5jbGFzc0xpc3QuYWRkKFwiY2FyZC1wcmljZVwiKVxuICBzZWN0aW9uM2NhcmQzcHJpY2UudGV4dENvbnRlbnQgPSBcIiQyLjIwXCJcbiAgc2VjdGlvbjNjYXJkcy5hcHBlbmQoc2VjdGlvbjNjYXJkMSwgc2VjdGlvbjNjYXJkMiwgc2VjdGlvbjNjYXJkMylcbiAgc2VjdGlvbjNjYXJkMS5hcHBlbmQoc2VjdGlvbjNjYXJkMW5hbWUsIHNlY3Rpb24zY2FyZDFwcmljZSlcbiAgc2VjdGlvbjNjYXJkMi5hcHBlbmQoc2VjdGlvbjNjYXJkMm5hbWUsIHNlY3Rpb24zY2FyZDJwcmljZSlcbiAgc2VjdGlvbjNjYXJkMy5hcHBlbmQoc2VjdGlvbjNjYXJkM25hbWUsIHNlY3Rpb24zY2FyZDNwcmljZSlcbiAgbmV3Q29udGVudERpdi5hcHBlbmQoc2VjdGlvbjNUaXRsZSwgc2VjdGlvbjNIciwgc2VjdGlvbjNjYXJkcylcbiAgb2xkQ29udGVudERpdi5yZXBsYWNlV2l0aChuZXdDb250ZW50RGl2KTtcbn1cbmV4cG9ydCB7IG1lbnVQYWdlIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=