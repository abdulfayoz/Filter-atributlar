/**
 * Attribute Manipulation Methods
 *
 * hasAttribute
 * getAttribute
 * setAttribute
 * removeAttribute
 *
 */

const title = document.querySelector("h1");
const link = document.querySelector("link");

console.log(title.hasAttribute("class"));
console.log(title.getAttribute("class"));

title.setAttribute("id", "value");
// title.removeAttribute("id");

title.removeAttribute("class");
link.removeAttribute("href");
