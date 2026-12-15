import api from './api';

export const getRecipes = async () => {
  const response = await api.get('/api/recipes');
  return response.data;
};

export const getRecipeById = async (id) => {
  const response = await api.get(`/api/recipes/${id}`);
  return response.data;
};

export const createRecipe = async (recipeData) => {
  const response = await api.post('/api/recipes', recipeData);
  return response.data;
};

export const updateRecipe = async (id, recipeData) => {
  const response = await api.put(`/api/recipes/${id}`, recipeData);
  return response.data;
};

export const deleteRecipe = async (id) => {
  const response = await api.delete(`/api/recipes/${id}`);
  return response.data;
};
