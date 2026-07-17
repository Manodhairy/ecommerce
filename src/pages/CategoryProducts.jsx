import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Loader from "../components/common/Loader";
import ProductGrid from "../components/product/ProductGrid";

import { getCategoryProducts } from "../services/productService";

const CategoryProducts = () => {
  const { categoryName } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, [categoryName]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await getCategoryProducts(categoryName);

      setProducts(response.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">

        <h1 className="text-3xl font-bold mb-6 capitalize">
          {categoryName}
        </h1>

        <ProductGrid products={products} />

      </div>
    </>
  );
};

export default CategoryProducts;