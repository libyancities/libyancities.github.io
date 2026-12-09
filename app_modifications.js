const aboutCardBtn = document.getElementById("aboutCardBtn");
const aboutModalBackdrop = document.getElementById("aboutModalBackdrop");
const closeAboutModalBtn = document.getElementById("closeAboutModalBtn");

function positionDropdownSafely() {
  const rect = optionsMenuBtn.getBoundingClientRect();
  const panelWidth = Math.min(260, window.innerWidth - 24);
  optionsDropdownPanel.style.width = `${panelWidth}px`;
  optionsDropdownPanel.style.top = `${Math.max(12, rect.bottom + 6)}px`;

  let leftPos = rect.left;
  if (leftPos + panelWidth > window.innerWidth - 12) {
    leftPos = window.innerWidth - panelWidth - 12;
  }
  if (leftPos < 12) {
    leftPos = 12;
  }
  optionsDropdownPanel.style.left = `${leftPos}px`;
  optionsDropdownPanel.style.right = "auto";
}

function openAboutModal() {
  optionsDropdownPanel.classList.remove("open");
  aboutModalBackdrop.classList.add("open");
  aboutModalBackdrop.setAttribute("aria-hidden", "false");
}

optionsMenuBtn.addEventListener("mouseenter", positionDropdownSafely);
optionsMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  positionDropdownSafely();
  const isOpen = optionsDropdownPanel.classList.toggle("open");
  optionsMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("resize", positionDropdownSafely);
aboutEncyclopediaBtn.addEventListener("click", openAboutModal);
aboutCardBtn.addEventListener("click", openAboutModal);

closeAboutModalBtn.addEventListener("click", () => {
  aboutModalBackdrop.classList.remove("open");
  aboutModalBackdrop.setAttribute("aria-hidden", "true");
});
