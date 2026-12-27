import React from 'react';

export default function Item({ task, onToggle }) {
  const link = (
    <a
      href="#"
      className="todo-task"
      onClick={(e) => {
        e.preventDefault();
        onToggle(task);
      }}
    >
      {task.text}
    </a>
  );
  return (
    <div className="row">
      <div className="col-1">{task.id}</div>
      <div className="col">
        {task.state === 'finished' ? <s>{link}</s> : link}
      </div>
    </div>
  );
}
