import { API_URL } from '../config';

// export const fetcher = {
//   get: async ({ categoryId, sortType, asc, searchValue, currentPage }) => {
//     try {
//       const searchString = `${API_URL}?page=${currentPage}&limit=4&${
//         categoryId > 0 ? `category=${categoryId}` : ''
//       }&sortBy=${sortType.sortProperty}&order=${asc ? 'asc' : 'desc'}${
//         searchValue ? `&search=${searchValue}` : ''
//       }`;

//       console.log(searchString);

//       const response = await fetch(searchString);

//       if (response.ok) {
//         return await response.json();
//       }
//     } catch (error) {
//       console.error('Error during GET request: ', error);
//     }
//   },
// };

export const fetcher = {
  get: async ({ categoryId, sortType, asc, searchValue, currentPage, limit }) => {
    try {
      const url = new URL(API_URL);

      // Параметры запроса для mockAPI
      url.searchParams.append('page', currentPage);
      url.searchParams.append('limit', limit);

      if (categoryId > 0) url.searchParams.append('category', categoryId);

      if (searchValue) url.searchParams.append('title', searchValue);
      // Для mockAPI используем 'title' вместо 'search'

      url.searchParams.append('sortBy', sortType.sortProperty);

      url.searchParams.append('order', asc ? 'asc' : 'desc');

      const response = await fetch(url.toString());

      if (response.ok) {
        const items = await response.json();

        // Для mockAPI делаем дополнительный запрос для получения общего количества
        const countUrl = new URL(API_URL);
        if (categoryId > 0) countUrl.searchParams.append('category', categoryId);

        if (searchValue) countUrl.searchParams.append('title', searchValue);

        const countResponse = await fetch(countUrl.toString());

        const allItems = await countResponse.json();

        const totalCount = Array.isArray(allItems) ? allItems.length : 0;

        return {
          items,
          totalCount,
        };
      } else if (response.status === 404) {
        return { items: [], totalCount: 0 };
      }
    } catch (error) {
      console.error('FETCHER ERROR:', error);
      return { items: [], totalCount: 0 }; 
    }
  },
};
