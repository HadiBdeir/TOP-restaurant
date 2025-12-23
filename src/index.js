import "./styles.css";
import { homePageContent } from "./home-screen.js";
import { menuPageContent } from "./menu-screen.js";
import { aboutPageContent } from "./about-screen.js";
const content = document.querySelector("#content");
const homeNav = document.querySelector("#home-nav");
const menuNav = document.querySelector("#menu-nav");
const aboutNav = document.querySelector("#about-nav");

homePageContent(content);

homeNav.addEventListener("click", () => {
  homePageContent(content);
});

menuNav.addEventListener("click", () => {
  menuPageContent(content);
});

aboutNav.addEventListener("click", () => {
  aboutPageContent(content);
});
