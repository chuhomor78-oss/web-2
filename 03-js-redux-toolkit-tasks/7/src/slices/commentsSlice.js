import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

const adapter = createEntityAdapter();
const slice = createSlice({
  name: 'comments',
  initialState: adapter.getInitialState(),
  reducers: { addComments: adapter.addMany, addComment: adapter.addOne },
});
export const { actions } = slice;
export const selectors = adapter.getSelectors((state) => state.comments);
export default slice.reducer;
