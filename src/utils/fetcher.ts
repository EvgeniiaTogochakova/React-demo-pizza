import axios from 'axios';
import { API_URL } from '../config';


export interface IFetcherGetParams {
  categoryId: number;
  sort: {
    name: string;
    sortProperty: string;
  };
  asc: boolean;
  searchValue: string;
  currentPage: number;
  limit: number;
}

export interface IApiResponse {
  items: IPizzaItem[];
  totalCount: number;
}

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


// Создаем кастомный экземпляр Axios с настройками
const api = axios.create({
  validateStatus: function (status) {
    // Разрешаем:
    // - Успешные статусы (200-299)
    // - 404 (Not Found) - для случаев "пицца не найдена"
    return (status >= 200 && status < 300) || status === 404;
  },
});

export const fetcher = {
  get: async (params: IFetcherGetParams): Promise<IApiResponse> => {
    try {
      const url = new URL(API_URL);

      const { categoryId, sort, asc, searchValue, currentPage, limit } = params;

      // Параметры запроса для mockAPI
      url.searchParams.append('page', String(currentPage));
      url.searchParams.append('limit', String(limit));

      if (categoryId > 0) url.searchParams.append('category', String(categoryId));

      if (searchValue) url.searchParams.append('title', searchValue);
      // Для mockAPI используем 'title' вместо 'search'

      url.searchParams.append('sortBy', sort.sortProperty);

      url.searchParams.append('order', asc ? 'asc' : 'desc');

      // console.log(url.toString());

      // const response = await fetch(url.toString());
      const response = await api.get(url.toString());

      // if (response.ok) {
      if (response.status >= 200 && response.status < 300) {
        // const items = await response.json();
        const items = response.data;

        // Для mockAPI делаем дополнительный запрос для получения общего количества
        const countUrl = new URL(API_URL);
        if (categoryId > 0) countUrl.searchParams.append('category', String(categoryId));

        if (searchValue) countUrl.searchParams.append('title', searchValue);

        // const countResponse = await fetch(countUrl.toString());
        const countResponse = await api.get(countUrl.toString());

        // const allItems = await countResponse.json();
        const allItems = countResponse.data;

        const totalCount = Array.isArray(allItems) ? allItems.length : 0;

        // console.log(items, totalCount);

        // console.log('Успешно получены данные');
        return {
          items,
          totalCount,
        };
      }

      // console.log('Все остальные случаи, включая 404');
      return { items: [], totalCount: 0 };
    } catch (error) {
      console.error('Произошла ошибка в fetcher.get', error);
      // console.error('FETCHER ERROR:', error);
      // return { items: [], totalCount: 0 };
      throw Error('Сервер недоступен'); // вариант, когда заработает createAsyncThunk и не понадобятся предыдущие две строчки
    }
  },

  getOne: async (id: string): Promise<IPizzaItem | null> => {
    try {
      const url = new URL(`${API_URL}/${id}`);
      // console.log(url.toString());

      const response = await api.get(url.toString());

      return response.status===404? null: response.data;
    } catch (error) {
      console.error('Ошибка сервера в fetcher.getOne', error);
      throw Error('Данные не получены'); // Перебрасываем ошибку для createAsyncThunk
    }
  },
};
