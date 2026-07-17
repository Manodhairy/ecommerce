import { useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {

  const dispatch = useDispatch();

  const handleCart = () => {

    dispatch(addToCart(product));

    toast.success("Product Added");

  };

  return (
    <div className="border rounded-lg shadow p-4">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover rounded"
      />

      <h2 className="font-bold mt-3">
        {product.title}
      </h2>

      <p className="text-blue-600 font-semibold">
        ₹ {product.price}
      </p>

      <button
        onClick={handleCart}
        className="mt-3 w-full bg-green-600 text-white py-2 rounded"
      >
        Add To Cart
      </button>

    </div>
  );
};

export default ProductCard;