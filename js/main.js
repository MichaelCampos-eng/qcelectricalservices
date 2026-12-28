// 1. Mobile menu: the Menu button opens and closes the links
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// 2. Contact form: opens an email with the visitor's answers filled in
const EMAIL = "quintin@qcelectricalservices.com";
const form = document.querySelector("#contact-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = new FormData(form);
    const subject = `${answers.get("service")} in ${answers.get("city")}`;
    const body = [
      `Name: ${answers.get("name")}`,
      `Phone: ${answers.get("phone")}`,
      `City: ${answers.get("city")}`,
      `Service: ${answers.get("service")}`,
      "",
      answers.get("message"),
    ].join("\r\n");

    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector("#form-status").textContent =
      "Your email app should open with the message ready. Press send there to finish. If nothing opened, call (714) 805-1181.";
  });
}
