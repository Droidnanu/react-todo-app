import { useEffect, useState } from "react";
import "./Todo.css"
import { MdCheck } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";
const Todo = () => {
    const [inputValue, setInputValue] = useState("");
    const [task, setTask] = useState([]);

    const [dateTime, setDateTime] = useState();


    const handleInputChange = (value) => {
        setInputValue(value);
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();
        if (!inputValue) return;


        if (task.includes(inputValue)) {
            setInputValue("");
            return;
        }
        setTask((prevTask) => [...prevTask, inputValue]);
        setInputValue("");
    };

    useEffect(() => {
        const interval = setInterval(() => {

            const now = new Date();
            const formatedDate = now.toLocaleDateString();
            const formatedTime = now.toLocaleTimeString();
            setDateTime(`${formatedDate}-${formatedTime}`)

        }, 1000);
        return () => clearInterval(interval);
    }, [])


    return (
        <>
            <section className="todo-container">
                <header>
                    <h1>Todo List</h1>
                </header>
                <h2 className="date-time">{dateTime}</h2>
                <section className="form" onSubmit={handleFormSubmit}>
                    <form >
                        <div>
                            <input type="text" className="todo-input"
                                autoComplete="off" value={inputValue}
                                onChange={(event) => handleInputChange(event.target.value)} />
                        </div>
                        <div>
                            <button type="submit" className="todo-btn">Add Task</button>
                        </div>
                    </form>

                </section>
                <section className="myUnOrdList">
                    <ul>
                        {task.map((curTask, index) => {
                            return (
                                <li key={index} className="todo-item">
                                    <span>{curTask}</span>
                                    <button className="check-btn">
                                        <MdCheck />
                                    </button>
                                    <button className="delete-btn">
                                        <MdDeleteForever />
                                    </button>
                                </li>
                            );

                        })}
                    </ul>

                </section>

            </section>

        </>
    )
}
export default Todo;