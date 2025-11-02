//Array with Default Value
let  toDoList = [{name:'makedinner' , dueDate:'12-11-2012'},
                 {name:'watchyoutube', dueDate:'12-12-2012'}
                ];
// All Values of toDoList will be rendered to webpage
renderToDoList();
function renderToDoList () 
    {
      // this variable will have html to be rendered
      let  toDoListHTML =''; 
      for 
          (let i = 0; i < toDoList.length ; i++  ) 
          { 
          const toDoObject =  toDoList[i];
          const name = toDoObject.name;
          const dueDate = toDoObject.dueDate;
          const html = `<div class="name-input">${name}</div>
                        <div class="due-date-input">${dueDate}</div>
                        <button class="delete-button" 
                                onclick="toDoList.splice(${i},1);
                                renderToDoList();">
                                Delete
                        </button>
                        
                        `;
          toDoListHTML += html ;  
          }
        document.querySelector('.js-to-do-list').innerHTML = toDoListHTML; 
     } 

function  addToDo 
    ()
    {
    const  inputElement = document.querySelector ('.js-name-input');
    const name = inputElement.value;
    
    
    const dueDateElement = document.querySelector ('.js-due-date-input');
    const dueDate = dueDateElement.value;
    toDoList.push({name:name, dueDate:dueDate});
    
    console.log(toDoList);
    inputElement.value = '';
    
    renderToDoList();
    
    }