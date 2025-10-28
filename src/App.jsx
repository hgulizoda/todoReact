import Tasks from "./components/Tasks";
import Buttons from "./components/Buttons";
import Input from "./components/Input";
import { useEffect, useState } from "react";
import { useRef } from "react";

const App = () => {
  const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  const [todos, setTodos] = useState(storedTodos);
  const [updated, setValue] = useState(null);
  const [totalImportant, setImportant] = useState(0);
  const [totalSecondary, setSecondary] = useState(0);

  useEffect(() => {
    setImportant(todos.filter((todo) => todo.isImportant).length);
    setSecondary(todos.filter((todo) => !todo.isImportant).length);
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    setImportant(todos.filter((todo) => todo.isImportant).length);
  }, [todos]);
  const inputRef = useRef();
  function handleSubmit(e) {
    e.preventDefault();
    const value = e.target[0].value.trim();

    if (!value) return;
    if (updated) {
      const updatedTodo = todos.map((todo) =>
        todo.id === updated
          ? {
              ...todo,
              text: value,
              isImportant: value.endsWith("!"),
            }
          : todo
      );

      setTodos(updatedTodo);
      inputRef.current.value = "";
      setValue(null);
    } else {
      const newToDo = {
        id: Date.now(),
        text: value,
        isCompleted: false,
        isImportant: value.endsWith("!"),
      };
      setTodos((prev) => [...prev, newToDo]);
    }

    e.target[0].value = "";
  }
  function deleteItems(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function editItems(todo) {
    setValue(todo.id);
    inputRef.current.value = todo.text;
  }

  function handleCompleted(id) {
    const newTodos = todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            isCompleted: !todo.isCompleted,
          }
        : todo
    );
    setTodos(newTodos);
  }

  return (
    <div className="box mt-[100px]">
      <h1 className="font-bold text-4xl mb-1.5">To-Do List</h1>
      <p className="text-gray-600 mb-3 text-m">
        End your task with "!" to mark it as important.
      </p>
      <Input onSubmit={handleSubmit} ref={inputRef} updated={updated} />
      <div className="box-bottom  ">
        <div className="box-important block">
          <h2>
            Important tasks <span>({totalImportant})</span>
          </h2>
          {todos
            .filter((task) => task.isImportant)
            .map((task) => (
              <div
                key={task.id}
                className="flex w-[90%] bg-gray-300 justify-between items-center pl-2.5 rounded-xl"
              >
                <Tasks
                  {...task}
                  onClick={() => handleCompleted(task.id)}
                  className={task.isCompleted ? "line-through" : ""}
                />
                <div className="task-right flex gap-1">
                  <Buttons
                    type="delete"
                    text="Delete"
                    onClick={() => deleteItems(task.id)}
                  />
                  <Buttons
                    type="edit"
                    text="Edit"
                    onClick={() => editItems(task)}
                  />
                </div>
              </div>
            ))}
        </div>
        <div className="box-unimportant block">
          <h2>
            Secondary tasks <span>({totalSecondary})</span>
          </h2>
          {todos
            .filter((task) => !task.isImportant)
            .map((task) => (
              <div
                className="flex w-[90%] bg-gray-300 justify-between  items-center pl-2.5 rounded-xl "
                key={task.id}
              >
                <Tasks
                  {...task}
                  onClick={() => handleCompleted(task.id)}
                  className={task.isCompleted ? "line-through" : ""}
                />
                <div className="task-right flex gap-1">
                  <Buttons
                    type="delete"
                    text="Delete"
                    onClick={() => deleteItems(task.id)}
                  />
                  <Buttons
                    type="edit"
                    text="Edit"
                    onClick={() => editItems(task)}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default App;
