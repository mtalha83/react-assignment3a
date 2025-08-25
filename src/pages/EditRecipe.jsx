import { useDispatch, useSelector } from 'react-redux';
import { useParams, Navigate } from 'react-router-dom';
import RecipeForm from '../components/RecipeForm';
import { updateRecipe, selectRecipeById } from '../store/recipeSlice';

const EditRecipe = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const recipe = useSelector(selectRecipeById(Number(id)));

  const handleSubmit = (recipeData) => {
    dispatch(updateRecipe({ id: Number(id), ...recipeData }));
  };

  if (!recipe) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <RecipeForm onSubmit={handleSubmit} initialData={recipe} />
    </div>
  );
};

export default EditRecipe;