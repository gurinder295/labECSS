// Get the width of the background rectangle
const background = document.querySelector("rect");
const totalWidth = background.width.baseVal.value;

// Calculate the bar width using the percentage
const percentText = document.querySelector("text").textContent;
const percent = parseFloat(percentText.replace("%", "")) / 100;
const barWidth = percent * totalWidth;

// Update the CSS variables
const rootRule = document.styleSheets[1].cssRules[0];

rootRule.style.setProperty("--bar-rest", "0px");
rootRule.style.setProperty("--bar-active", `${barWidth}px`);