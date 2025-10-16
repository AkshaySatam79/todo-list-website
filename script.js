let input = document.getElementById('todo-input');
let addBtn = document.getElementById('add-btn');
let todoList = document.getElementById('todo-list');  
let removeBtn = document.getElementById('remove');

addBtn.addEventListener('click', function() {
    let task = input.value.trim();    
    if (task) {
        let li = document.createElement('li');
        li.textContent = task;
        todoList.appendChild(li);
        input.value = '';
    }
});

// Remove the last item
removeBtn.addEventListener('click',function(){
    todoList.removeChild(todoList.lastChild);
})