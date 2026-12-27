import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const tasksApi = createApi({
  reducerPath: 'tasksApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  tagTypes: ['Task'],
  endpoints: (build) => ({
    getTasks: build.query({ query: () => 'tasks', providesTags: ['Task'] }),
    addTask: build.mutation({
      query: (text) => ({ url: 'tasks', method: 'POST', body: { text } }),
      invalidatesTags: ['Task'],
    }),
    deleteTask: build.mutation({
      query: (id) => ({ url: 'tasks/' + id, method: 'DELETE' }),
      invalidatesTags: ['Task'],
    }),
  }),
});
export const { useGetTasksQuery, useAddTaskMutation, useDeleteTaskMutation } =
  tasksApi;
