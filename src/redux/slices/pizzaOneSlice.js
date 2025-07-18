import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetcher } from '../../utils/fetcher';

export const fetchPizzaOne = createAsyncThunk(
  'pizza/fetchPizzaOne',
  async (params, thunkAPI) => {
    try {
      console.log('Вызван fetchPizzaOne');
      return await fetcher.getOne(params);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

const initialState = {
  item: null,
  isLoading: true,
  error: null,
  idError: null,
};


export const pizzaOneSlice = createSlice({
  name: 'pizzaOne',
  initialState,
  reducers: {
    makeIdError: (state, action) => {
      state.idError = action.payload;
    },
    clearIdError: (state) => {
      state.idError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizzaOne.pending, (state) => {
        console.log('Идет отправка');
        state.item = null;
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPizzaOne.fulfilled, (state, action) => {
        state.isLoading = false;
        state.item = action.payload;
        console.log('Все хорошо');
      })
      .addCase(fetchPizzaOne.rejected, (state, action) => {
        state.isLoading = false;
        state.item = null;
        state.error = action.payload;
        console.log('Произошла ошибка');
      });
  },
});


export const { makeIdError, clearIdError } = pizzaOneSlice.actions;
export default pizzaOneSlice.reducer;
