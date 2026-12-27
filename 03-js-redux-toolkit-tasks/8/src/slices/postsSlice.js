import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { actions as usersActions } from './usersSlice.js';

const postsAdapter = createEntityAdapter();

const initialState = postsAdapter.getInitialState();

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPosts: postsAdapter.addMany,
    addPost: postsAdapter.addOne,
    updatePost: postsAdapter.updateOne,
    // При удалении поста передается весь пост
    removePost: (state, { payload }) =>
      postsAdapter.removeOne(state, payload.id),
  },
  extraReducers: (builder) => {
    builder.addCase(usersActions.removeUser, (state, { payload }) => {
      const remaining = Object.values(state.entities).filter(
        (item) => item.author !== payload,
      );
      postsAdapter.setAll(state, remaining);
    });
  },
});

export const { actions } = postsSlice;
export const selectors = postsAdapter.getSelectors((state) => state.posts);
export default postsSlice.reducer;
