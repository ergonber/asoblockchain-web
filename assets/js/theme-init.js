(function () {
  try {
    var savedTheme = localStorage.getItem("aso-theme");
    if (savedTheme === "night") {
      document.documentElement.setAttribute("data-theme", "night");
    }
  } catch (e) {}
})();
