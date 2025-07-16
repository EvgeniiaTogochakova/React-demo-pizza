import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetcher } from '../../utils/fetcher';

export const fetchPizzas = createAsyncThunk(
  'pizzas/fetchPizzasAndTotalCount',
  async (params, thunkAPI) => {
    try {
      return await fetcher.get(params);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

const initialState = {
  items: [],
  totalCount: 0,
  isLoading: true,
  error: null,
};


export const pizzasSlice = createSlice({
  name: 'pizzas',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizzas.pending, (state) => {
        console.log('Идет отправка');
        state.items = [];
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPizzas.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.totalCount = action.payload.totalCount;
        console.log(state, 'Все хорошо');
      })
      .addCase(fetchPizzas.rejected, (state, action) => {
        state.isLoading = false;
        state.items=[];
        state.error = action.payload;
        console.log('Произошла ошибка');
      });
  },
});

export default pizzasSlice.reducer;
