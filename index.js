const API_URL = "http://localhost:3000";

const todosElement = document.querySelector("#todos");

const loadTodos = async () => {
    const response = await fetch(`${API_URL}/todos`);
    const todos = await response.json();

    todosElement.innerHTML = "";
    for (const todo of todos) {
        // Pour chaque todo, on crée un li qui contient la tâche et un bouton
        // 💡 on utilise data-id pour pouvoir récupérer l'id pour le patch
        todosElement.innerHTML += `<li>
            <button data-id="${todo.id}">${todo.completed ? "✅" : "❌"}</button>
            ${todo.task}
        </li>`;
    }

    // On ajoute un listener 'click pour chaque todo'
    for (const button of todosElement.querySelectorAll("button")) {
        button.addEventListener("click", async (event) => {
            // event.target is the button just clicked
            const id = event.target.dataset.id; // on récupère l'id depuis data-id
            const completed = event.target.innerText !== "✅"; // on inverse le completed de la tâche

            // on met à jour la UI
            event.target.innerHTML = event.target.innerText !== "✅" ? "✅" : "❌";

            // on met à jour la todo dans l'API
            await fetch(`${API_URL}/todos/${id}`, {
                method: "PATCH",
                headers: {"content-type": "application/json"}, // très important pour récuperer le body en json
                body: JSON.stringify({completed}),
            });
        });
    }
};

loadTodos();
