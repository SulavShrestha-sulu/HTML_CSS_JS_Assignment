const input = document.getElementById("itemInput");
const addButton = document.getElementById("addItem");
const itemList = document.getElementById("itemList");

function addItem() {
  const value = input.value.trim();

  if (!value) {
    alert("Please enter an item.");
    input.focus();
    return;
  }

  const item = document.createElement("li");
  item.textContent = value;
  itemList.appendChild(item);

  input.value = "";
  input.focus();
}

addButton.addEventListener("click", addItem);

input.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    addItem();
  }
});
