var table = document.createElement("table");

document.addEventListener("DOMContentLoaded", function (e) {
  var sections = document.getElementsByClassName("section");
  for (s of sections) {
    setupSection(s);
  }
  document.getElementsByTagName("h1")[0].appendChild(table);
});

function setupSection(s) {
  var level = s.getAttribute("level");
  var a = document.createElement("a");
  a.innerText = s.getAttribute("id");
  a.href = "#" + s.getAttribute("id");
  var tr = document.createElement("tr");
  var e = document.createElement("span");
  for (i = 0; i < level - 1; i++) {
    e.innerText += "___";
  }
  e.innerText += " ";
  tr.prepend(e);
  table.appendChild(tr);
  tr.appendChild(a);
}
