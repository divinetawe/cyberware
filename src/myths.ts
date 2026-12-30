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

// Share a myth
function shareText(claim: string, truth: string): string {

  return `Myth: ${claim} ${truth}`; // your turn
}

async function shareMyth(button: HTMLButtonElement): Promise<void> {
  const card = button.closest("article");
  if (!card) return;

  const claim = card.querySelector("h2")?.textContent ?? "";
  const truth = card.querySelector(".truth")?.textContent ?? "";
  const text = shareText(claim, truth);
  const url = `${location.origin}${location.pathname}#${card.id}`;

  try {
    if (navigator.share) {
      await navigator.share({ text, url });
    } else {
      await navigator.clipboard.writeText(`${text} ${url}`);
      button.textContent = "Copied. Paste it in a chat";
    }
  } catch (error) {
    // Closing the share menu is not a problem, so ignore it
    if (error instanceof DOMException && error.name === "AbortError") return;
    button.textContent = "Couldn't share. Try again";
  }
}

const shareButtons = document.querySelectorAll<HTMLButtonElement>(".share");

for (const button of shareButtons) {
  button.addEventListener("click", () => shareMyth(button));
}

// Open the card that a shared link points to
const linkedCard = document.getElementById(location.hash.slice(1));
linkedCard?.querySelector("details")?.setAttribute("open", "");

const lessonCount: number = "twenty";