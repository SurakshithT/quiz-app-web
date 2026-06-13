const input = document.getElementById("entryInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("list");
const statusText = document.getElementById("statusText");

const storageKey = `project-items-${document.title}`;

function readItems() {
  const saved = localStorage.getItem(storageKey);
  if (saved) return JSON.parse(saved);
  return Array.from(list.children).map((item) => item.textContent);
}

function saveItems(items) {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

function render(items) {
  list.innerHTML = "";
  items.forEach((text, index) => {
    const item = document.createElement("li");
    item.textContent = text;
    item.title = "Click to remove";
    item.addEventListener("click", () => {
      const nextItems = readItems().filter((_, itemIndex) => itemIndex !== index);
      saveItems(nextItems);
      render(nextItems);
      statusText.textContent = "Entry removed";
    });
    list.appendChild(item);
  });
}

button.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) {
    statusText.textContent = "Please type something first";
    return;
  }
  const items = [...readItems(), value];
  saveItems(items);
  render(items);
  input.value = "";
  statusText.textContent = "Entry added";
});

render(readItems());
