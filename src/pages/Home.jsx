import { useEffect, useState } from "react";

import Navbar from "../components/common/Navbar";
import Loader from "../components/common/Loader";

import CategoryList from "../components/category/CategoryList";
import ProductGrid from "../components/product/ProductGrid";

import {
  getCategories,
  getProducts,
} from "../services/productService";

const Home = () => {

  const [categories, setCategories] = useState([]);

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const categoryData = await getCategories();

      const productData = await getProducts();

      setCategories(categoryData);

      setProducts(productData.products.slice(0, 8));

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

        <h2 className="text-2xl font-bold mb-4">

          Categories

        </h2>

        <CategoryList categories={categories} />

        <h2 className="text-2xl font-bold mt-8 mb-4">

          Latest Products

        </h2>

        <ProductGrid products={products} />

      </div>

    </>
  );
};

export default Home;