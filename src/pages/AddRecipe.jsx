import { useDispatch } from 'react-redux';
import RecipeForm from '../components/RecipeForm';
import { addRecipe } from '../store/recipeSlice';

const AddRecipe = () => {
  const dispatch = useDispatch();

  const handleSubmit = (recipeData) => {
    dispatch(addRecipe(recipeData));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <RecipeForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddRecipe;