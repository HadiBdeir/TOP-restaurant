import homeScreenFoodImg from "./assets/images/big-moes-food1.webp";

export function homePageContent(content) {
  content.replaceChildren();

  const container = document.createElement("div");
  container.id = "home-screen-container";

  const textWrapper = document.createElement("div");
  textWrapper.classList.add("text-wrapper");

  const title = document.createElement("h1");
  title.textContent =
    "Have you had a juiceir burger? Though so!";
  title.classList.add("home-screen-title");

  const titleSubText = document.createElement("h2");
  titleSubText.textContent =
    "Rooted in tradition and expertise, with flavours that dance in your mouth.";

  titleSubText.classList.add("home-screen-subtitle");

  const orderButton = document.createElement("button");
  orderButton.textContent = "Order Now";
  orderButton.classList.add("order-btn");

  const homeScreenFood = document.createElement("img");
  homeScreenFood.src = homeScreenFoodImg;
  homeScreenFood.alt = "Food Example";
  homeScreenFood.classList.add("home-screen-food-img");

  textWrapper.append(title, titleSubText, orderButton);
  container.append(textWrapper, homeScreenFood);
  content.append(container);

  console.log("Hello, World");
}
