import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, { payload: { task } }) => {
      state.tasks.unshift(task);
    },
  },
});

export const { addTask } = tasksSlice.actions;

export default tasksSlice.reducer;
