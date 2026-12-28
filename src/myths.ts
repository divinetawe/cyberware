function matches(cardTopic: string, chosenTopic: string): boolean {
  return chosenTopic === "all" || cardTopic === chosenTopic;
}

const buttons = document.querySelectorAll<HTMLButtonElement>(".filters button");
const cards = document.querySelectorAll<HTMLElement>("article[data-topic]");

function showTopic(chosenTopic: string): void {
  for (const card of cards) {
    const cardTopic = card.dataset.topic ?? "";
    card.hidden = !(matches(cardTopic, chosenTopic)); //return a boolean based on matches
  }

  for (const button of buttons) {
    const isChosen = button.dataset.filter === chosenTopic;
    button.setAttribute("aria-pressed", String(isChosen));
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    showTopic(button.dataset.filter ?? "all");
  });
}