document.addEventListener("DOMContentLoaded", () => {
  const loginRegisterLinks = document.getElementById("loginRegisterLinks");
  const userNav = document.getElementById("userNav");
  const welcomeUser = document.getElementById("welcomeUser");
  const logoutBtn = document.getElementById("logoutBtn");

  function updateNavbarUser() {
    let loggedInUserStr = localStorage.getItem("loggedInUser");
    let loggedInUser = null;
    if (loggedInUserStr) {
      try {
        loggedInUser = JSON.parse(loggedInUserStr);
      } catch {}
    }

    if (loggedInUser && loggedInUser.username) {
      loginRegisterLinks.style.display = "none";   // hide login/register
      userNav.classList.remove("hidden");          // show user info + logout
      welcomeUser.textContent = `Welcome, ${loggedInUser.username}`;
    } else {
      loginRegisterLinks.style.display = "flex";   // show login/register
      userNav.classList.add("hidden");             // hide user info + logout
      welcomeUser.textContent = "";
    }
  }

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    // Optionally clear other user-related storage here
    updateNavbarUser();
    window.location.href = "index.html";
  });

  updateNavbarUser();
});
