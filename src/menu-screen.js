import friedChickenImg from "./assets/images/chicken1.webp";
import glazedFriedChickenImg from "./assets/images/glazedchicken1.webp";

export function menuPageContent(content) {
  content.replaceChildren();

  const container = document.createElement("div");
  container.id = "menu-screen-container";

  const title = document.createElement("h2");
  title.classList.add("title");
  title.textContent = "Menu";

  const cardContainer = document.createElement("div");
  cardContainer.id = "menu-card-container";

  const koreanFriedChickenWings = new createMenuCard(
    "Korean Fried Chicken Wings",
    "Shatteringly crisp wings coated in sweet heat and deep oil",
    27,
    friedChickenImg
  );

  const glazedKoreanFriedChickenWings = new createMenuCard(
    "Glazed Korean Fried Chicken Wings",
    "Shatteringly crisp wings, glazed in sweet and savory Korean sauce",
    32,
    glazedFriedChickenImg
  );

  const spicyGarlicChicken = new createMenuCard(
    "Spicy Garlic Chicken",
    "Crispy chicken tossed in a fiery garlic sauce",
    30,
    glazedFriedChickenImg
  );

  const honeyButterChicken = new createMenuCard(
    "Honey Butter Chicken",
    "Golden fried chicken coated with sweet honey butter glaze",
    28,
    glazedFriedChickenImg
  );

  const soyGarlicChicken = new createMenuCard(
    "Soy Garlic Chicken",
    "Crispy chicken in savory soy-garlic sauce with sesame seeds",
    29,
    glazedFriedChickenImg
  );

  const cheesyBulgogiChicken = new createMenuCard(
    "Cheesy Bulgogi Chicken",
    "Juicy chicken topped with melted cheese and bulgogi sauce",
    35,
    glazedFriedChickenImg
  );

  cardContainer.append(
    koreanFriedChickenWings,
    glazedKoreanFriedChickenWings,
    spicyGarlicChicken,
    honeyButterChicken,
    soyGarlicChicken,
    cheesyBulgogiChicken
  );
  container.append(title, cardContainer);
  content.append(container);
}

function createMenuCard(name, description, price, img) {
  this.name = name;
  this.description = description;
  this.price = price;
  this.img = img;

  const card = document.createElement("div");
  card.classList.add("menu-card");

  const cardText = document.createElement("div");
  cardText.classList.add("menu-card-text");

  const itemName = document.createElement("h3");
  itemName.textContent = name;

  const itemDescription = document.createElement("p");
  itemDescription.textContent = description;

  const itemPrice = document.createElement("p");
  itemPrice.textContent = price + "$";

  const itemImg = document.createElement("img");
  itemImg.src = img;
  itemImg.alt = name;
  itemImg.classList.add("menu-item-img");

  cardText.append(itemName, itemDescription, itemPrice);
  card.append(cardText, itemImg);

  return card;
}
