let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let addtask = document.getElementById("addtask");
let form = document.getElementById("taskForm");

addtask.addEventListener("click", () => {
  form.style.display = "block";
});

document.getElementById("addBtn").addEventListener("click", () => {
  let task = document.getElementById("taskInput").value;
  let deadline = document.getElementById("deadlineInput").value;
  if(task && deadline){
    tasks.push({
      task: task,
      deadline: deadline,
      completed: false
    });
    tasks.sort((a,b) => new Date(a.deadline) - new Date(b.deadline));
    updateTable();
    document.getElementById("taskInput").value = "";
    document.getElementById("deadlineInput").value = "";
    form.style.display = "none";
  }
});

document.getElementById("cancelBtn").addEventListener("click", () => {
  document.getElementById("taskInput").value = "";
  document.getElementById("deadlineInput").value = "";
  form.style.display = "none";
});

function updateTable(){
  let table = document.querySelector(".tasktable");
  while(table.rows.length > 2){
    table.deleteRow(2);
  }
  tasks.forEach((t,index) => {
    let parts = t.deadline.split("T");
    let date = parts[0];
    let time = parts[1];
    let d = date.split("-");
    let formatted = time + " (" + d[2] + "-" + d[1] + "-" + d[0] + ")";
    let row = table.insertRow(-1);
    let c1 = row.insertCell(0);
    let c2 = row.insertCell(1);
    let c3 = row.insertCell(2);
    let c4 = row.insertCell(3);
    if(t.completed){
      c1.innerHTML = t.task + 
      ` <span class="deleteTask" data-index="${index}" style="color:red;cursor:pointer;margin-left:10px;">🗑</span>`;
      c2.innerHTML = formatted;
      c3.innerHTML = "";
      c4.innerHTML = "";
    }else{
      c1.innerHTML = "";
      c2.innerHTML = "";
      c3.innerHTML =
      `<input type="checkbox" class="completeBox" data-index="${index}">
       ${t.task}
       <span class="deleteTask" data-index="${index}" style="color:red;cursor:pointer;margin-left:10px;">🗑</span>`;
      c4.innerHTML = formatted;
    }
  });

  document.querySelectorAll(".completeBox").forEach(box => {
    box.addEventListener("change", function(){
      let i = this.dataset.index;
      tasks[i].completed = true;
      updateTable();
    });
  });

  document.querySelectorAll(".deleteTask").forEach(btn => {
    btn.addEventListener("click", function(){
      let i = this.dataset.index;
      tasks.splice(i,1);
      updateTable();
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.getElementById("deleteat").addEventListener("click", () => {
  tasks = [];
  updateTable();
});

document.getElementById("deletect").addEventListener("click", () => {
  tasks = tasks.filter(t => !t.completed);
  updateTable();
});

let aboutBtn = document.getElementById("about");
let aboutBox = document.getElementById("aboutBox");

aboutBtn.addEventListener("click", () => {
  aboutBox.style.display = "block";
});

document.getElementById("closeAbout").addEventListener("click", () => {
  aboutBox.style.display = "none";
});
updateTable();