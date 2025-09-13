let data = document.querySelector("input");
let btn = document.querySelector("#add");
let list = document.querySelector("ul");
let clear = document.querySelector(".Clear");
let buttons = document.querySelectorAll(".buttons button");
let search = document.querySelector("#Search");
// array of tasks
let arrayOfTasks = [];

if (localStorage.getItem("data")) {
  arrayOfTasks = JSON.parse(localStorage.getItem("data"));
  CreatElement(arrayOfTasks);
}

btn.onclick = function () {
  // clear arr
  arrayOfTasks = JSON.parse(localStorage.getItem("data"));
  // add task to array of tasks
  arrayOfTasks.push({
    id: Date.now(),
    task: data.value,
    completed: false,
  });
  localStorage.setItem("data", JSON.stringify(arrayOfTasks));
  // clear the input
  data.value = "";
  // show tasks
  CreatElement(arrayOfTasks);
};

function CreatElement(arrayOfTasks) {
  //empty the list before adding new tasks
  list.innerHTML = "";
  arrayOfTasks.forEach((element) => {
    let taskLi = document.createElement("li");
    let taskDiv = document.createElement("div");
    let taskDele = document.createElement("button");
    let taskSpan = document.createElement("span");
    let taskChek = document.createElement("input");
    taskDele.className = "delete";
    taskChek.type = "checkbox";

    taskChek.checked = element.completed;
    taskSpan.appendChild(document.createTextNode(element.task));
    taskSpan.setAttribute("id", element.id);

    taskDiv.appendChild(taskChek);
    taskDiv.appendChild(taskSpan);
    taskLi.appendChild(taskDiv);
    taskDele.appendChild(document.createTextNode("🗑️"));
    taskLi.appendChild(taskDele);
    list.appendChild(taskLi);

    //   checkbox  update
    taskChek.onclick = function () {
      if (taskChek.checked === true) {
        element.completed = true;
        localStorage.setItem("data", JSON.stringify(arrayOfTasks));
      } else {
        element.completed = false;
        localStorage.setItem("data", JSON.stringify(arrayOfTasks));
      }
      // show completed tasks with line through
      taskSpan.style.textDecoration = element.completed
        ? "line-through"
        : "none";
    };
    // delete button
    taskDele.onclick = function () {
      taskLi.remove();
      localStorage.setItem(
        "data",
        JSON.stringify(arrayOfTasks.filter((e) => e.id !== element.id))
      );
      arrayOfTasks = JSON.parse(localStorage.getItem("data"));
    };
  });
}
// clear completed tasks
clear.onclick = function () {
  arrayOfTasks = arrayOfTasks.filter((e) => e.completed === false);
  localStorage.setItem("data", JSON.stringify(arrayOfTasks));
  CreatElement(arrayOfTasks);
};
// filter buttons
buttons.forEach((btn) => {
  btn.onclick = function () {
    // animation for buttons
    buttons.forEach((b) => b.classList.remove("activated"));
    btn.classList.add("activated");
    if (btn.classList.contains("all")) {
      CreatElement(arrayOfTasks);
    } else if (btn.classList.contains("active")) {
      CreatElement(arrayOfTasks.filter((e) => e.completed === false));
    } else {
      CreatElement(arrayOfTasks.filter((e) => e.completed === true));
    }
  };
});
Search.onkeyup = function () {
  CreatElement(
    arrayOfTasks.filter((e) =>
      e.task.toLowerCase().includes(Search.value.toLowerCase())
    )
  );
}