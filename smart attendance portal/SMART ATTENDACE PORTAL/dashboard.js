function toggleProfileMenu() {
    const menu = document.getElementById("profileDropdown");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
  }
  
  window.addEventListener("click", function (e) {
    const profileBtn = document.querySelector(".profile-btn");
    const dropdown = document.getElementById("profileDropdown");
  
    if (!profileBtn.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });
  