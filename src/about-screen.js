export function aboutPageContent(content) {
  content.replaceChildren();

  const container = document.createElement("div");
  container.classList.add("about-us-screen-container");

  const title = document.createElement("h2");
  title.classList.add("title");
  title.textContent = "About Us";

  const aboutUsText = document.createElement("p");
  aboutUsText.textContent =
    "We’re all about Korean fried chicken done right. Each piece is crispy, juicy, and bursting with bold, authentic flavors. Our sauces are hand-crafted, our recipes perfected, and every bite is made to be unforgettable. This is chicken you’ll crave, the kind that keeps you coming back for more.";
  aboutUsText.classList.add("about-us");

  const aboutUsLocation = document.createElement("p");
  aboutUsLocation.textContent = "3rd quarter, nice ave, markson, USA";
  aboutUsLocation.classList.add("about-us");

  const aboutUsNumber = document.createElement("p");
  aboutUsNumber.textContent = "123-456-7890";
  aboutUsNumber.classList.add("about-us");

  container.append(title, aboutUsText, aboutUsLocation, aboutUsNumber);
  content.append(container);
}
