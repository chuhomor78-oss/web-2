import omit from 'lodash/omit';
import { legacy_createStore as createStore } from 'redux';

const reducer = (state = {}, action) => {
  if (action.type === 'TASK_ADD') {
    const { task } = action.payload;
    return { ...state, [task.id]: task };
  }
  if (action.type === 'TASK_REMOVE') return omit(state, action.payload.id);
  return state;
};
export default (initialState = {}) => createStore(reducer, initialState);
