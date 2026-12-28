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

export { aboutPage }