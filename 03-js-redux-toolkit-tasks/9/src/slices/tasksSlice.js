import axios from 'axios';

import {
  createSlice,
  createEntityAdapter,
  createAsyncThunk,
} from '@reduxjs/toolkit';
import routes from '../routes.js';

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  const response = await axios.get(routes.tasksPath());
  return response.data.items;
});

export const addTask = createAsyncThunk('tasks/addTask', async (name) => {
  const response = await axios.post(routes.tasksPath(), { name });
  return response.data;
});
export const removeTask = createAsyncThunk('tasks/removeTask', async (id) => {
  await axios.delete(routes.taskPath(id));
  return id;
});
const adapter = createEntityAdapter();
const slice = createSlice({
  name: 'tasks',
  initialState: adapter.getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, adapter.setAll)
      .addCase(addTask.fulfilled, adapter.addOne)
      .addCase(removeTask.fulfilled, adapter.removeOne);
  },
});
export const selectors = adapter.getSelectors((state) => state.tasks);
export default slice.reducer;
