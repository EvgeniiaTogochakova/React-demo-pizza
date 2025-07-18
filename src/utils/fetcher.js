import axios from 'axios';
import { API_URL } from '../config';

// Создаем кастомный экземпляр Axios с настройками
const api = axios.create({
  validateStatus: function(status) {
    // Разрешаем:
    // - Успешные статусы (200-299)
    // - 404 (Not Found) - для случаев "пицца не найдена"
    return (status >= 200 && status < 300) || status === 404;
  }
});


export const fetcher = {
  get: async ({ categoryId, sort, asc, searchValue, currentPage, limit }) => {
    try {
      const url = new URL(API_URL);

      // Параметры запроса для mockAPI
      url.searchParams.append('page', currentPage);
      url.searchParams.append('limit', limit);

      if (categoryId > 0) url.searchParams.append('category', categoryId);

      if (searchValue) url.searchParams.append('title', searchValue);
      // Для mockAPI используем 'title' вместо 'search'

      url.searchParams.append('sortBy', sort.sortProperty);

      url.searchParams.append('order', asc ? 'asc' : 'desc');

      console.log(url.toString());

      // const response = await fetch(url.toString());
      const response = await api.get(url.toString());

      // if (response.ok) {
      if (response.status >= 200 && response.status < 300) {
        // const items = await response.json();
        const items = response.data;

        // Для mockAPI делаем дополнительный запрос для получения общего количества
        const countUrl = new URL(API_URL);
        if (categoryId > 0) countUrl.searchParams.append('category', categoryId);

        if (searchValue) countUrl.searchParams.append('title', searchValue);

        // const countResponse = await fetch(countUrl.toString());
        const countResponse = await api.get(countUrl.toString());

        // const allItems = await countResponse.json();
        const allItems = countResponse.data;

        const totalCount = Array.isArray(allItems) ? allItems.length : 0;

        console.log(items, totalCount);

        return {
          items,
          totalCount,
        };
      } else if (response.status === 404) {
        console.log('Проверка else if');
        return { items: [], totalCount: 0 };
      }
    } catch (error) {
      console.log('Проверка catch error');
      // console.error('FETCHER ERROR:', error);
      // return { items: [], totalCount: 0 };
      throw Error('Сервер недоступен'); // вариант, когда заработает createAsyncThunk и не понадобятся предыдущие две строчки
    }
  },
  

  getOne: async (id) => {
    try {
      const url = new URL(`${API_URL}/${id}`); // Проверьте API_URL!
      console.log(url.toString());
      
      const response = await api.get(url.toString());

      if (response.status === 404) {
        console.log('Статус ответа 404');
        return null; // Чётко обозначаем отсутствие данных
      }

      if (response.data) {
        return response.data;
      }

    } catch (error) {
      console.error('Ошибка сервера в fetcher.getOne:', error);
      throw Error('Данные не получены'); // Перебрасываем ошибку для createAsyncThunk
    }
  },
};
