
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const category = document.getElementById("todo-category");
const list = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = input.value;
  const categoryValue = category.value;

  // ToDoを作る
  const li = document.createElement("li");
  li.className = "todo-item";

  // カテゴリーの形を作る
  const shape = document.createElement("span");
  shape.className = "category-shape " + categoryValue;

  // ToDoの文字を作る
  const todoText = document.createElement("span");
  todoText.className = "todo-text";
  todoText.textContent = text;

  // 削除ボタンを作る
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  deleteButton.addEventListener("click", function() {
    li.remove();
    emptyMessage.style.display =
      list.children.length === 0 ? "block" : "none";
  });

  // 一覧に追加
  li.appendChild(shape);
  li.appendChild(todoText);
  li.appendChild(deleteButton);
  list.appendChild(li);

  input.value = "";
  emptyMessage.style.display = "none";
});
