import { useSelector } from "react-redux";

import Navbar from "../components/common/Navbar";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";

const Cart = () => {

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">

        <h1 className="text-3xl font-bold mb-6">
          My Cart
        </h1>

        {cartItems.length === 0 ? (

          <h2 className="text-center text-xl">
            Cart is Empty
          </h2>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="lg:col-span-2">

              {cartItems.map((item) => (

                <CartItem
                  key={item.id}
                  item={item}
                />

              ))}

            </div>

            <CartSummary cartItems={cartItems} />

          </div>

        )}

      </div>

    </>
  );
};

export default Cart;