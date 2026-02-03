const body = document.querySelector("body");
const darkMode = document.querySelector(".mode");
const todo = document.querySelector(".todo");
const h1 = document.querySelector("h1");
const input = document.querySelector("input");
const btnAdd = document.querySelector(".btnAdd");
const list = document.querySelector(".list");

let isMode = true;
darkMode.addEventListener("click", () => {
  isMode ? (isMode = false) : (isMode = true);

  if (isMode) {
    body.style.background = "cadetblue";
    todo.style.background = "white";
    h1.style.color = "black";
  } else {
    body.style.background = "black";
    todo.style.background = "cadetblue";
    h1.style.color = "white";
  }
});
let data = JSON.parse(localStorage.getItem("todo")) || [];

btnAdd.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  const value =
    input.value.trim()[0].toUpperCase() +
    input.value.trim().slice(1).toLowerCase();

  data.push(value);

  input.value = "";
  saveData();
  getData();
});

function getData() {
  list.innerHTML = "";

  data.forEach((el, idx) => {
    const card = document.createElement("div");
    const h2 = document.createElement("h2");
    const del = document.createElement("button");

    card.classList.add("card");
    del.classList.add("del");

    del.textContent = "delete";
    h2.textContent = el;

    del.addEventListener("click", () => {
      delData(idx);
    });

    card.append(h2);
    card.append(del);
    list.append(card);
  });
}
function delData(idx) {
  data.splice(idx, 1);
  saveData();
  getData();
}

function saveData() {
  localStorage.setItem("todo", JSON.stringify(data));
}
getData();
