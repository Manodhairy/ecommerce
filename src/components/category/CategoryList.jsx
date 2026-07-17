import CategoryCard from "./CategoryCard";

const CategoryList = ({ categories }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {categories.map((category) => (
        <CategoryCard
          key={category}
          category={category}
        />
      ))}
    </div>
  );
};

export default CategoryList;