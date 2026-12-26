import React, {useState} from "react";
import "./App.css"

function DoList (){
    const [input, setInput] = useState("");
    const [category, setCategory] = useState("All")
    const [todo, setToDo] = useState([]);

    const addToDo = (e) => {
        e.preventDefault();
        if (input.trim() == "") return;    

        setToDo([...todo, { id: crypto.randomUUID(), text: input.trim(), category: "Active" }]);
        setInput("");
    }

    const removeTask = (id) => {
        
        setToDo(todo.filter((task) =>task.id !== id ));
    }

    const filtered = todo.filter((todo) => category == "All" || todo.category === category);
    
    const changeCategory = (id, newCategory) => {
        setToDo (todo.map((task) => task.id === id ? {...task, category : newCategory} : task)
        );
    };

    return (<main className="do-right">
        <h2> Do Right </h2>
        {/*userInput*/}
        <form onSubmit={addToDo}>
            <input value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add your task"
            />
            <button type="submit">Add</button>
        </form>

        
        {/*filter 'All, Completed , Active'*/}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All</option>
            <option value="Completed">Completed</option>
            <option value="Active">Active</option>

        </select>

        <ul>
            {filtered.map((task)=>(<li key = {task.id}>{task.text}
                <button onClick={()=> removeTask(task.id)}>Remove</button>
                <select value={task.category} onChange={(e) => changeCategory(task.id, e.target.value)}>
                    <option value="Completed">Completed</option>
                    <option value="Active">Active</option>

                </select>
                </li>))}
        </ul>

        {/*ul for all and Completed*/}
        {/*while active has edit and remove*/}
       
    </main>)

}

export default DoList;