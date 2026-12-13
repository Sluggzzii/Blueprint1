const menuBtn = document.querySelector(".menu-btn");
const links = document.querySelector(".links");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
links.addEventListener("click", () => links.classList.remove("open"));

// Category filters are built from the data-type of each piece
const pieces = [...document.querySelectorAll(".piece")];
const types = ["All", ...new Set(pieces.map(p => p.dataset.type))];
const filters = document.getElementById("filters");
filters.innerHTML = types.map((t, i) => `<button class="${i ? "" : "active"}">${t}</button>`).join("");
filters.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  [...filters.children].forEach(b => b.classList.toggle("active", b === e.target));
  pieces.forEach(p => { p.hidden = e.target.textContent !== "All" && p.dataset.type !== e.target.textContent; });
});

document.getElementById("year").textContent = new Date().getFullYear();
