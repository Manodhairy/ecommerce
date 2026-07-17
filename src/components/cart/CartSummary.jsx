import { useNavigate } from "react-router-dom";

const CartSummary = ({ cartItems }) => {

  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="border rounded-lg shadow p-5">

      <h2 className="text-2xl font-bold mb-4">
        Order Summary
      </h2>

      <p className="mb-3">
        Total :
        <span className="font-bold">
          {" "}
          ₹ {total}
        </span>
      </p>

      <button
        onClick={() => navigate("/payment")}
        className="bg-green-600 text-white w-full py-2 rounded"
      >
        Proceed To Payment
      </button>

    </div>
  );
};

export default CartSummary;