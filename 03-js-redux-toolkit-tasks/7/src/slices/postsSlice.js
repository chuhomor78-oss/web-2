import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

const adapter = createEntityAdapter();
const slice = createSlice({
  name: 'posts',
  initialState: adapter.getInitialState(),
  reducers: {
    addPosts: adapter.addMany,
    addPost: adapter.addOne,
    updatePost: adapter.updateOne,
  },
});
export const { actions } = slice;
export const selectors = adapter.getSelectors((state) => state.posts);
export default slice.reducer;
