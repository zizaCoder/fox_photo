var elToggler = document.querySelector("#menu-toggle");
var elMenu = document.querySelector("ul");

var openMenu = function () {
  elMenu.classList.add("active");
  elToggler.querySelector("i").className = "fas fa-times";
  elToggler.addEventListener("click", closeMenu);
};

var closeMenu = function () {
  elMenu.classList.remove("active");
  elToggler.querySelector("i").className = "fas fa-bars";
  elToggler.removeEventListener("click", closeMenu);
};

elToggler.addEventListener("click", openMenu);
