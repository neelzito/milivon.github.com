const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", open);
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () =>
  toggleMenu(menu.getAttribute("aria-expanded") !== "true"),
);
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

function selectIn(group, onSelect) {
  const buttons = document.querySelectorAll(group + " button");
  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      buttons.forEach((item) =>
        item.setAttribute("aria-pressed", item === button),
      );
      onSelect(button);
    }),
  );
}

const sculpture = document.querySelector(".sculpture");
selectIn(".finishes", (button) => {
  const finish = button.title.toLowerCase();
  sculpture.src = "assets/studio/" + finish + ".webp";
  sculpture.alt = "MILIVON’s layered M in " + finish;
});

const apps = document.querySelectorAll("[data-platform]");
function filterApps(platform) {
  let count = 0;
  apps.forEach((app) => {
    app.hidden =
      platform !== "All" && !app.dataset.platform.split(" ").includes(platform);
    if (!app.hidden) count++;
  });
  document.querySelector("#products sup").textContent = String(count).padStart(
    2,
    "0",
  );
}
selectIn(".filters", (button) => filterApps(button.textContent));
window.addEventListener("hashchange", () => {
  if (location.hash === "#rows-and-routes")
    document.querySelector(".filters button").click();
});
