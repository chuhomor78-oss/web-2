import _ from 'lodash';
import { combineReducers } from 'redux';

const comments = (state = {}, action) => {
  if (action.type === 'TASK_COMMENT_ADD') {
    const { comment } = action.payload;
    return { ...state, [comment.id]: comment };
  }
  if (action.type === 'TASK_COMMENT_REMOVE')
    return _.omit(state, action.payload.id);
  if (action.type === 'TASK_REMOVE')
    return _.omitBy(state, { taskId: action.payload.id });
  return state;
};

const tasks = (state = {}, action) => {
  if (action.type === 'TASK_ADD') {
    const { task } = action.payload;
    return { ...state, [task.id]: task };
  }
  if (action.type === 'TASK_REMOVE') return _.omit(state, action.payload.id);
  return state;
};

export default combineReducers({
  comments,
  tasks,
});
