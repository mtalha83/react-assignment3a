import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { selectAllRecipes, selectFavorites } from '../store/recipeSlice';

const Home = () => {
  const allRecipes = useSelector(selectAllRecipes);
  const favorites = useSelector(selectFavorites);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFavorites, setShowFavorites] = useState(false);

  const categories = ['All', 'Appetizer', 'Main Course', 'Dessert', 'Snack', 'Beverage'];
  
  const recipesToShow = showFavorites ? favorites : allRecipes;
  
  const filteredRecipes = recipesToShow.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Recipe Book</h1>
        <Link
          to="/add"
          className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          <Plus size={20} className="mr-2" />
          Add Recipe
        </Link>
      </div>
      
      
      <div className="bg-white p-4 rounded-lg shadow-md mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search recipes or ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(category => (
              <option key={category} value={category.toLowerCase()}>
                {category}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="favorites"
            checked={showFavorites}
            onChange={(e) => setShowFavorites(e.target.checked)}
            className="mr-2 h-4 w-4 text-blue-500 rounded"
          />
          <label htmlFor="favorites" className="text-gray-700">
            Show only favorites
          </label>
        </div>
      </div>
      
    
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            No recipes found
          </h2>
          <p className="text-gray-500 mb-6">
            {showFavorites 
              ? "You don't have any favorite recipes yet." 
              : "Get started by adding your first recipe!"}
          </p>
          {!showFavorites && (
            <Link
              to="/add"
              className="inline-flex items-center bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              <Plus size={20} className="mr-2" />
              Add Your First Recipe
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;