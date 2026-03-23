const tas = document.querySelector("#input");
const btn = document.querySelector("#button");
const list = document.querySelector("#list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

const renderTasks = () => {
    list.innerHTML = "";
    tasks.forEach((t,index)=>{
        const li = document.createElement("li");
        li.style.opacity = 0;

        const span = document.createElement("span");
        span.textContent = t.text;
        if(t.done) span.classList.add("done");
        span.style.cursor="pointer";
        span.addEventListener("click", ()=>{
            t.done = !t.done;
            saveTasks();
            span.classList.toggle("done");
        });

        const delBtn = document.createElement("button");
        delBtn.textContent="X";
        delBtn.classList.add("delete-btn");
        delBtn.addEventListener("click", ()=>{
            tasks.splice(index,1);
            saveTasks();
            li.style.opacity=0;
            setTimeout(renderTasks,300);
        });

        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);

        setTimeout(()=>li.style.opacity=1,50);
    });
};

const addTask = ()=>{
    const taskText = tas.value.trim();
    if(taskText!==""){
        tasks.push({text:taskText,done:false});
        saveTasks();
        renderTasks();
        tas.value="";
    }
}

btn.addEventListener("click",addTask);
tas.addEventListener("keypress",(e)=>{
    if(e.key==="Enter") addTask();
});

renderTasks();
