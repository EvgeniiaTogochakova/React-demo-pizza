// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// import { fetcher } from '../../utils/fetcher';

// export const fetchPizzaOne = createAsyncThunk(
//   'pizza/fetchPizzaOne',
//   async (params, thunkAPI) => {
//     try {
//       console.log('Вызван fetchPizzaOne');
//       return await fetcher.getOne(params);
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.message);
//     }
//   },
// );

// const initialState = {
//   item: null,
//   isLoading: true,
//   error: null,
//   idError: null,
// };

// export const pizzaOneSlice = createSlice({
//   name: 'pizzaOne',
//   initialState,
//   reducers: {
//     makeIdError: (state, action) => {
//       state.idError = action.payload;
//     },
//     clearIdError: (state) => {
//       state.idError = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchPizzaOne.pending, (state) => {
//         console.log('Идет отправка');
//         state.item = null;
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchPizzaOne.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.item = action.payload;
//         console.log('Все хорошо');
//       })
//       .addCase(fetchPizzaOne.rejected, (state, action) => {
//         state.isLoading = false;
//         state.item = null;
//         state.error = action.payload;
//         console.log('Произошла ошибка');
//       });
//   },
// });

// export const { makeIdError, clearIdError } = pizzaOneSlice.actions;
// export default pizzaOneSlice.reducer;

import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetcher } from '../../utils/fetcher';

// 1. Интерфейс пиццы
export interface IPizzaItem {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  types: number[];
  sizes: number[];
  category: number;
  rating: number;
}

// 2. Состояние слайса
interface IPizzaOneState {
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
>('pizza/fetchPizzaOne', async (id: string, { rejectWithValue }) => {
  try {
    const pizza = await fetcher.getOne(id);
    console.log('Вызван fetchPizzaOne');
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
