import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { actions as usersActions } from './usersSlice.js';
import { actions as postsActions } from './postsSlice.js';

const commentsAdapter = createEntityAdapter();

const initialState = commentsAdapter.getInitialState();

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    addComments: commentsAdapter.addMany,
    addComment: commentsAdapter.addOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(usersActions.removeUser, (state, { payload }) => {
        const remaining = Object.values(state.entities).filter(
          (item) => item.author !== payload,
        );
        commentsAdapter.setAll(state, remaining);
      })
      .addCase(postsActions.removePost, (state, { payload }) => {
        commentsAdapter.removeMany(state, payload.comments);
      });
  },
});

export const { actions } = commentsSlice;
export const selectors = commentsAdapter.getSelectors(
  (state) => state.comments,
);
export default commentsSlice.reducer;
