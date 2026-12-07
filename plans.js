const selector = document.querySelector(".plan-tabs");
const buttons = [...selector.querySelectorAll("button")];

function showPlan(selectedButton) {
  for (const button of buttons) {
    const selected = button === selectedButton;
    button.setAttribute("aria-pressed", String(selected));
    document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => showPlan(button));
}

showPlan(buttons[0]);
selector.hidden = false;
