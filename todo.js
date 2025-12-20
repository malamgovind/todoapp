console.log("govind");

let page = 1;

const url = "https://simplecrudapi.com/api/todos";
const key = "YOUR_REAL_API_KEY";

const list = document.getElementById("todoList");

let editId = null;

async function getTodos() {
  const r = await fetch(url + "?page=" + page);
  const d = await r.json();
  showTodos(d.data);
  document.getElementById("pageNo").innerText = page;
}

function showTodos(todos) {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const div = document.createElement("div");
    div.className = "todo";
    div.innerHTML = `<b>${todo.title}</b>
     <p>${todo.description || ""}</p>
      <div>
        <button onclick="edit('${todo.id}')">Edit</button>
        <button onclick="remove('${todo.id}')">Delete</button>
      </div>
    `;

    todoList.appendChild(div);
  });
}

async function edit(id) {
  const r = await fetch(url + "/" + id, {
    headers: {
      Authorization: "Bearer " + key,
    },
  });

  const d = await r.json();

  document.getElementById("title").value = d.data.title;
  document.getElementById("description").value = d.data.description;

  editId = id;
}

async function remove(id) {
  await fetch(url + "/" + id, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + key,
    },
  });

  getTodos();
}

async function submitTodo() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  const data = {
    title,
    description,
    user_id: null,
  };

  if (editId) {
    await fetch(url + "/" + editId, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    editId = null;
  } else {
    await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  }

  clear();
  getTodos();
}

function clear() {
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("completed").checked = false;
}

getTodos();

function next() {
  page++;
  getTodos();
}

function prev() {
  if (page > 1) {
    page--;
    getTodos();
  }
}
