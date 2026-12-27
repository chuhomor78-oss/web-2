import { configureStore } from '@reduxjs/toolkit';

import { tasksApi } from './tasksApi.js';
export default configureStore({
  reducer: { [tasksApi.reducerPath]: tasksApi.reducer },
  middleware: (getDefault) => getDefault().concat(tasksApi.middleware),
});
