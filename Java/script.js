/* =========================
   Java Record - script.js
   Author: Hima Varsha
========================= */

// Show alert when page loads (only once per session)
if (!sessionStorage.getItem("visited")) {
  console.log("Welcome to Java Record by Hima Varsha");
  sessionStorage.setItem("visited", "true");
}

/* =========================
   Confirm before leaving page
========================= */
function confirmLeave() {
  return confirm("Do you want to go back to Home?");
}

/* =========================
   Highlight current unit link
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a");

  links.forEach(link => {
    if (link.href === window.location.href) {
      link.style.backgroundColor = "#0f62fe";
      link.style.color = "#ffffff";
    }
  });
});

/* =========================
   Scroll to top button
========================= */
const btn = document.createElement("button");
btn.innerText = "⬆";
btn.style.position = "fixed";
btn.style.bottom = "20px";
btn.style.right = "20px";
btn.style.padding = "10px 14px";
btn.style.borderRadius = "50%";
btn.style.border = "none";
btn.style.background = "#0f62fe";
btn.style.color = "#fff";
btn.style.cursor = "pointer";
btn.style.display = "none";
btn.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";

document.body.appendChild(btn);

window.addEventListener("scroll", () => {
  btn.style.display = window.scrollY > 200 ? "block" : "none";
});

btn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================
   Button click log (optional)
========================= */
document.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    console.log("Navigating to:", a.getAttribute("href"));
  });
});
