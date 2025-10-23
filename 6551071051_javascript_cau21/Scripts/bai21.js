$(document).ready(function() {

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    

    renderTodos();


    $('#addButton').click(addTodo);

    
    $('#todoInput').keypress(function(e) {
        if (e.which === 13) { 
            addTodo();
        }
    });

 
    function addTodo() {
        const todoText = $('#todoInput').val().trim();
        
        if (todoText) {
            todos.push({
                text: todoText,
                completed: false
            });
            
         
            saveTodos();
       
            $('#todoInput').val('');
            
          
            renderTodos();
        }
    }

    function renderTodos() {
        const $todoList = $('#todoList');
        $todoList.empty();

        todos.forEach((todo, index) => {
            const $li = $('<li>')
                .addClass('todo-item')
                .toggleClass('completed', todo.completed);

            const $todoText = $('<span>')
                .text(todo.text)
                .click(() => toggleTodo(index));

            const $deleteBtn = $('<button>')
                .addClass('delete-btn')
                .text('×')
                .click(() => deleteTodo(index));

            $li.append($todoText, $deleteBtn);
            $todoList.append($li);
        });
    }

   
    function toggleTodo(index) {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    }

   
    function deleteTodo(index) {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }
});
