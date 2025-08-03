import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetcher, IApiResponse, IFetcherGetParams, IPizzaItem } from '../../utils/fetcher';

export const fetchPizzas = createAsyncThunk<
  IApiResponse, // Тип успешного результата
  IFetcherGetParams, // Тип параметра
  {
    rejectValue: string; // Тип ошибки
  }
>('pizzas/fetchPizzasAndTotalCount', async (params, { rejectWithValue }) => {
  try {
    return await fetcher.get(params);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('Произошла неизвестная ошибка');
  }
});

export interface IPizzasState {
  items: IPizzaItem[] | [];
  totalCount: number;
  isLoading: boolean;
  error: string | null;
}

const initialState:IPizzasState = {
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
        // console.log('Идет отправка');
        state.items = [];
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPizzas.fulfilled, (state, action:PayloadAction<IApiResponse>) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.totalCount = action.payload.totalCount;
        // console.log(state, 'Все хорошо');
      })
      .addCase(fetchPizzas.rejected, (state, action:PayloadAction<string | undefined>) => {
        state.isLoading = false;
        state.items = [];
        state.error = action.payload ?? 'Не удалось загрузить пиццы';
        // console.log('Произошла ошибка');
      });
  },
});

export default pizzasSlice.reducer;
