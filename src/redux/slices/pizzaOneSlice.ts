import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetcher, IPizzaItem } from '../../utils/fetcher';

// 1. Интерфейс пиццы - смотри fetcher.ts

// 2. Состояние слайса
export interface IPizzaOneState {
  item: IPizzaItem | null;
  isLoading: boolean;
  error: string | null; // Только строки для ошибок
  idError: string | null;
}

// 3. Начальное состояние
const initialState: IPizzaOneState = {
  item: null,
  isLoading: true,
  error: null,
  idError: null,
};

// 4. Типизированный createAsyncThunk
export const fetchPizzaOne = createAsyncThunk<
  IPizzaItem | null, // Тип успешного результата
  string, // Тип параметра (id)
  {
    rejectValue: string; // Тип ошибки
  }
>('pizza/fetchPizzaOne', async (id, { rejectWithValue }) => {
  try {
    const pizza = await fetcher.getOne(id);
    // console.log('Вызван fetchPizzaOne');
    return pizza;
    
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('Произошла неизвестная ошибка');
  }
});

export const pizzaOneSlice = createSlice({
  name: 'pizzaOne',
  initialState,
  reducers: {
    makeIdError: (state, action: PayloadAction<string>) => {
      state.idError = action.payload;
    },
    clearIdError: (state) => {
      state.idError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizzaOne.pending, (state) => {
        state.item = null;
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPizzaOne.fulfilled, (state, action: PayloadAction<IPizzaItem | null>) => {
        state.isLoading = false;
        state.item = action.payload;
      })
      .addCase(fetchPizzaOne.rejected, (state, action: PayloadAction<string | undefined>) => {
        state.isLoading = false;
        state.item = null;
        state.error = action.payload ?? 'Не удалось загрузить пиццу';
      });
  },
});

export const { makeIdError, clearIdError } = pizzaOneSlice.actions;
export default pizzaOneSlice.reducer;
