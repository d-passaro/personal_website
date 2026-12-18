const toggle = document.querySelector("nav button");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  toggle.setAttribute("aria-pressed", dark);
}
setTheme(localStorage.getItem("theme") === "mono-dark");
toggle.hidden = false;
toggle.onclick = () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  localStorage.setItem("theme", dark ? "mono-dark" : "minimal-light");
};

const filters = document.querySelector(".filters");
if (filters && !document.querySelector(".cv")) {
  filters.hidden = false;
  const papers = document.querySelectorAll("#publications article");
  for (const button of filters.children) {
    button.onclick = () => {
      for (const option of filters.children) {
        option.setAttribute("aria-pressed", option === button);
      }
      const topic = button.dataset.topic;
      for (const paper of papers) {
        paper.hidden = topic !== "all" && paper.dataset.topic !== topic;
      }
    };
  }
}

const printButton = document.getElementById("print");
if (printButton) {
  printButton.hidden = false;
  printButton.onclick = () => window.print();
}
