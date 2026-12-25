import api from './api';

export const fetchRestaurants = async ({ search = '', cuisine = '' } = {}) => {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (cuisine && cuisine !== 'All') params.cuisine = cuisine;

  const response = await api.get('/restaurants', { params });
  return response.data.data || [];
};

export const fetchRestaurantById = async (id) => {
  const response = await api.get(`/restaurants/${id}`);
  return response.data.data;
};

export const createRestaurant = async (payload) => {
  const response = await api.post('/restaurants', payload);
  return response.data;
};

export const updateRestaurant = async (id, payload) => {
  const response = await api.put(`/restaurants/${id}`, payload);
  return response.data;
};

export const deleteRestaurant = async (id) => {
  const response = await api.delete(`/restaurants/${id}`);
  return response.data;
};
