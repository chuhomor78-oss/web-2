const logger = (store) => (next) => (action) => {
  console.group(action.type);
  console.info('dispatching', action);
  const result = next(action);
  console.log('next state', store.getState());
  console.groupEnd();
  return result;
};

const addDate = (store) => (next) => (action) => {
  if (action.type !== 'TASK_ADD') return next(action);
  const { task } = action.payload;
  const date = new Date().toLocaleDateString('ru-RU');
  const text = 'Задача на ' + date + ': ' + task.text;
  return next({
    ...action,
    payload: { ...action.payload, task: { ...task, text } },
  });
};

export default { logger, addDate };
