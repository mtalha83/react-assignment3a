import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Trash2, Edit, Heart } from 'lucide-react';
import { deleteRecipe, toggleFavorite } from '../store/recipeSlice';

const RecipeCard = ({ recipe }) => {
  const dispatch = useDispatch();
  const [showFullInstructions, setShowFullInstructions] = useState(false);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      dispatch(deleteRecipe(recipe.id));
    }
  };

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(recipe.id));
  };

  const truncatedInstructions = recipe.instructions.length > 100 
    ? `${recipe.instructions.substring(0, 100)}...` 
    : recipe.instructions;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {recipe.image && (
        <img 
          src={recipe.image} 
          alt={recipe.name} 
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{recipe.name}</h3>
          <button 
            onClick={handleToggleFavorite}
            className={`p-1 rounded-full ${recipe.favorite ? 'text-red-500' : 'text-gray-400'}`}
          >
            <Heart fill={recipe.favorite ? 'currentColor' : 'none'} />
          </button>
        </div>
        
        {recipe.category && (
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-3">
            {recipe.category}
          </span>
        )}
        
        <div className="mb-3">
          <h4 className="font-semibold text-gray-700 mb-1">Ingredients:</h4>
          <ul className="list-disc list-inside text-sm text-gray-600">
            {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
            {recipe.ingredients.length > 3 && (
              <li className="text-gray-400">+{recipe.ingredients.length - 3} more</li>
            )}
          </ul>
        </div>
        
        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 mb-1">Instructions:</h4>
          <p className="text-sm text-gray-600">
            {showFullInstructions ? recipe.instructions : truncatedInstructions}
            {recipe.instructions.length > 100 && (
              <button 
                onClick={() => setShowFullInstructions(!showFullInstructions)}
                className="text-blue-500 ml-1 text-sm"
              >
                {showFullInstructions ? 'Show less' : 'Read more'}
              </button>
            )}
          </p>
        </div>
        
        <div className="flex justify-between items-center">
          <Link
            to={`/edit/${recipe.id}`}
            className="flex items-center text-blue-500 hover:text-blue-700"
          >
            <Edit size={16} className="mr-1" />
            Edit
          </Link>
          
          <button
            onClick={handleDelete}
            className="flex items-center text-red-500 hover:text-red-700"
          >
            <Trash2 size={16} className="mr-1" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;