import React from "react";

function TodoList() {
  const todos = [
    {
      id: 1,
      task: "Clean Table",
      completed: true,
    },
    {
      id: 2,
      task: "Eat Food",
      completed: true,
    },
    {
      id: 3,
      task: "Read books",
      completed: false,
    },
  ];

  const renderTodo = todos.map((todo) => {
    return (
      <div key={todo.id}>
        {todo.completed ? (
          <del style={{ color: "green" }}>{todo.task}</del>
        ) : (
          <p style={{ color: "red" }}>{todo.task}</p>
        )}
      </div>
    );
  });

  const completedTodo = todos.filter((todo) => todo.completed).length;
  const totalLength = todos.length;

  return (
    <>
      <div>
        {renderTodo}
        <p>
          Completed Tasks : {completedTodo} / {totalLength}{" "}
        </p>
      </div>
    </>
  );
}

export default TodoList;
