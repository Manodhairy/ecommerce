import { useDispatch } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../../features/cart/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-between border rounded-lg p-4 shadow mb-4">

      <div className="flex items-center gap-4">

        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-24 h-24 object-cover rounded"
        />

        <div>
          <h3 className="font-bold">{item.title}</h3>

          <p className="text-blue-600 font-semibold">
            ₹ {item.price}
          </p>

          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="text-red-500 mt-2"
          >
            Remove
          </button>
        </div>

      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={() => dispatch(decreaseQty(item.id))}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => dispatch(increaseQty(item.id))}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          +
        </button>

      </div>

    </div>
  );
};

export default CartItem;