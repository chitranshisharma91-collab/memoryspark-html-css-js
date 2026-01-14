document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("themeBtn");

  button.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
     if (document.body.classList.contains("dark-mode")) {
    button.textContent = "Light Mode";
  } else {
    button.textContent = "Dark Mode";
  }
});
});
