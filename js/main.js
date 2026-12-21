var navlinks = {
  Home: "./index.html",
  About: "./about.html",
  "On Transformers": "./transformers/index.html",
  "Accessibility and Customization": "./customize.html",
  "Disclaimers and Copyright": "./disclaimer.html",
};

var loc = window.location.pathname.toLowerCase().split("/");
var depth = loc.length - loc.indexOf("arrenm.github.io") - 2;
var dir = "";
for (i = 0; i < depth; i++) {
  dir += "../";
}

var topnav = document.createElement("nav");
topnav.className = "topnav";
topnav.innerHTML = "ArrenM.github.io";

for (link in navlinks) {
  topnav.innerHTML +=
    '<a style="margin-left:0.5%; margin-right:0.5%" href="' +
    dir +
    navlinks[link] +
    '">' +
    link +
    "</a>\n";
}
document.body.appendChild(topnav);

var options = {
  "--main-bg": { type: "color", name: "Background color" },
  "--text-color": { type: "color", name: "Text color" },
  "--int-link": { type: "color", name: "Internal link color" },
  "--ext-link": { type: "color", name: "External link color" },
  "--font-family": {
    type: "select",
    name: "Font Family",
    selectOptions: ["Arial", "Courier New", "Georgia", "OpenDyslexic"],
  },
  "--font-family-custom": {
    type: "text",
    name: "Custom Font Family Override",
  },
  "--font-size": {
    type: "number",
    name: "Font Size",
  },
};

document.addEventListener("DOMContentLoaded", function (e) {
  for (o in options) {
    if (window.localStorage.getItem(o) != null) {
      document.documentElement.style.setProperty(o, localStorage.getItem(o));
    }
  }
  if (
    window.localStorage.getItem("--font-family-custom") != null &&
    window.localStorage.getItem("--font-family-custom") != "none"
  ) {
    document.documentElement.style.setProperty(
      "--font-family",
      localStorage.getItem("--font-family-custom"),
    );
  }
});
