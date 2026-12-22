const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


// Use the email address configured in the Contact section for the project enquiry link.
const contactEmailLink = document.getElementById("emailLink");
const employeeProject = document.getElementById("employeeProject");

if (contactEmailLink && employeeProject) {
  const configuredEmail = contactEmailLink.getAttribute("href");
  if (configuredEmail && configuredEmail.startsWith("mailto:")) {
    const emailAddress = configuredEmail.slice("mailto:".length).split("?")[0];
    employeeProject.href =
      `mailto:${emailAddress}?subject=${encodeURIComponent("Enquiry about your Employee Management Project")}`;
  }
}
