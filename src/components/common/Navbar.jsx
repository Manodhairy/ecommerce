import { ShoppingCart, LogOut, Store } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
  navigate("/");
};

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-16 flex justify-between items-center px-6">

        {/* Logo */}

        <Link
          to="/home"
          className="flex items-center gap-2"
        >
          <div className="bg-red-600 p-2 rounded-lg text-white">
            <Store size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold  text-[#62dfa5]">
              Matrix 
            </h1>

              
          </div>
        </Link>

        {/* Right Section */}

        <div className="flex items-center gap-5">

          {/* Cart */}

          <Link
            to="/cart"
            className="relative p-2 rounded-full hover:bg-gray-100 transition"
          >
            <ShoppingCart
              size={28}
              className="text-gray-700"
            />

            {totalQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex justify-center items-center">
                {totalQuantity}
              </span>
            )}
          </Link>

          {/* Logout */}

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </div>
    </header>
  );
};

export default Navbar;