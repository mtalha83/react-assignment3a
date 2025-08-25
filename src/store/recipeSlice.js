import { createSlice } from '@reduxjs/toolkit';


const loadRecipes = () => {
  try {
    const serializedState = localStorage.getItem('recipes');
    if (serializedState === null) {
      return [];
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return [];
  }
};


const saveRecipes = (recipes) => {
  try {
    const serializedState = JSON.stringify(recipes);
    localStorage.setItem('recipes', serializedState);
  } catch (err) {
    
  }
};

const initialState = {
  recipes: loadRecipes(),
};

export const recipeSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    addRecipe: (state, action) => {
      const newRecipe = {
        id: Date.now(),
        ...action.payload,
      };
      state.recipes.push(newRecipe);
      saveRecipes(state.recipes);
    },
    updateRecipe: (state, action) => {
      const { id, ...updatedRecipe } = action.payload;
      const index = state.recipes.findIndex(recipe => recipe.id === id);
      if (index !== -1) {
        state.recipes[index] = { id, ...updatedRecipe };
        saveRecipes(state.recipes);
      }
    },
    deleteRecipe: (state, action) => {
      state.recipes = state.recipes.filter(recipe => recipe.id !== action.payload);
      saveRecipes(state.recipes);
    },
    toggleFavorite: (state, action) => {
      const index = state.recipes.findIndex(recipe => recipe.id === action.payload);
      if (index !== -1) {
        state.recipes[index].favorite = !state.recipes[index].favorite;
        saveRecipes(state.recipes);
      }
    },
  },
});

export const { addRecipe, updateRecipe, deleteRecipe, toggleFavorite } = recipeSlice.actions;

export const selectAllRecipes = (state) => state.recipes.recipes;
export const selectRecipeById = (id) => (state) => state.recipes.recipes.find(recipe => recipe.id === id);
export const selectFavorites = (state) => state.recipes.recipes.filter(recipe => recipe.favorite);

export default recipeSlice.reducer;