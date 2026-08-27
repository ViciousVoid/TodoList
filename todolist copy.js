
const todoList = JSON.parse(localStorage.getItem('todoList')) || [];


document.querySelector('.add-button').addEventListener('click', () => {
  putValue();
})

document.querySelector('.remove-button').addEventListener('click', () => {
  spliceit()
})


function rendertodolist() {
  
  let todolistHTML = ''
  todoList.forEach((todoObject, index) => {

  const name = todoObject.name;
  const dueDate = todoObject.duedate;

  const html = `
  <div class = "js-html">
      <div class = "namevalue">
        ${todoObject.name}
      </div>
      
      <div class = "duedatevalue">
        ${todoObject.duedate}
      </div>  

      <button class="delete-button js-delete-button">Delete</button>
    </div>`;

  
    todolistHTML += html;

    
  })
  document.querySelector('.js-todo-list').innerHTML = todolistHTML;

    
  document.querySelectorAll('.js-delete-button').forEach((deletebutton, index) => {
  deletebutton.addEventListener('click', () => {
    deletetodo(index)
    }
    )
  })


  }



  

   function putValue() {
      const inputElement = document.querySelector('.input-1');
      const dateinputelement = document.querySelector('.dateselector')
      let name = inputElement.value;
      let duedate = dateinputelement.value
      
      
      if(name !== '') {
      todoList.push({
        //name: name,
        //date: duedate
        name,
        duedate
      })
    
    localStorage.setItem('todoList', JSON.stringify(todoList))};
      inputElement.value = '';

      rendertodolist();
      }


      function spliceit() {
        todoList.pop();
       
        localStorage.setItem('todoList', JSON.stringify(todoList)); rendertodolist();
      }


      function deletetodo(index) {
        todoList.splice(index, 1);
        localStorage.setItem('todoList', JSON.stringify(todoList))
        rendertodolist();

      }

      rendertodolist();


  

    

      

  

      
    

     /*  
     const nums = [1, 3, 1];
     let total = 0;

     for (let i = 0; i < nums.length; i += 1) {
      const num = nums[i];
      total += num;
      console.log(total);
     }

     console.log(total);

     */

      

    




