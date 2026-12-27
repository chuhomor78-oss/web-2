import React from 'react';
import Spinner from './Spinner.jsx';
import TodoForm from './TodoForm.jsx';
import {
  useGetTasksQuery,
  useAddTaskMutation,
  useDeleteTaskMutation,
} from '../services/tasksApi.js';

const TodoBox = () => {
  const { data: tasks = [], isLoading, isError } = useGetTasksQuery();
  const [addTask] = useAddTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const handleDeleteTask = (event, id) => {
    event.preventDefault();
    deleteTask(id);
  };

  const handleSubmitForm = (event, newTaskText) => {
    event.preventDefault();
    addTask(newTaskText);
  };

  const renderTodo = () => <TodoForm submitHandler={handleSubmitForm} />;

  if (isLoading) return <Spinner />;
  if (isError) return <p>Ошибка загрузки</p>;

  return (
    <div>
      <div className="mb-3">{renderTodo()}</div>
      <div>
        {tasks.map((task) => (
          <div key={task.id} className="row">
            <div className="col-1">{task.id}</div>
            <div className="col">
              <a
                href=""
                className="todo-task"
                onClick={(event) => handleDeleteTask(event, task.id)}
              >
                {task.text}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoBox;
