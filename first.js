

const form=document.querySelector("#todo");
const input=document.querySelector("#taskinput");
const tasklist=document.querySelector("#task-list");

let tasks=[];
function displayTasks(){
    tasklist.innerHTML="";
    
    for( let i=0;i<tasks.length;i++)
     {
        const li=document.createElement("li");
        const del=document.createElement("button");
        const t=document.createElement("button");
        li.innerHTML=tasks[i];
        del.innerHTML="delete";
        t.innerHTML="Completed";
        del.addEventListener("click",function(e){
          e.preventDefault();
          tasks.splice(i,1);
          displayTasks();
        })
        t.addEventListener("click",function(e){
          e.preventDefault();
          li.classList.toggle("Completed");
          if(t.innerHTML=="Completed")
          {
            t.innerHTML="undo";
          }
          else{
            t.innerHTML="Completed";
          }
        })
         li.appendChild(t);
          li.appendChild(del);
          tasklist.appendChild(li);
         
        }
}
form.addEventListener("submit",function(e){
e.preventDefault();
const task=input.value.trim();
if(task!=="")
{
    tasks.push(task);
    input.value="";
    displayTasks();
}
})

