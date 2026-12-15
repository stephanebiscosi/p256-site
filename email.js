// Adresse reconstituée côté navigateur pour ne pas l'exposer aux robots.
document.querySelectorAll("[data-r]").forEach(function (el) {
  var a = el.getAttribute("data-r").split("").reverse().join("");
  var link = document.createElement("a");
  link.href = "mai" + "lto:" + a;
  link.textContent = a;
  el.replaceWith(link);
});
