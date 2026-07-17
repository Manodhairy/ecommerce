import { useNavigate } from "react-router-dom";

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/category/${category}`)}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
      {category}
    </button>
  );
};

export default CategoryCard;