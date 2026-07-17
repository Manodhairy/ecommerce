import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

 const onSubmit = (data) => {
  if (
    data.email === "admin@gmail.com" &&
    data.password === "778899"
  ) {
    toast.success("Login Successful");
    localStorage.setItem("isLogin", "true");

    navigate("/home");
  } else {
    toast.error("Invalid Email or Password");
  }
};

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-lg p-8 w-96"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        {/* Email */}

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border rounded p-3 mb-2"
          {...register("email", {
            required: "Email is required",
          })}
        />

        {errors.email && (
          <p className="text-red-500 text-sm mb-3">
            {errors.email.message}
          </p>
        )}

        {/* Password */}

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full border rounded p-3 mb-2"
          {...register("password", {
            required: "Password is required",
          })}
        />

        {errors.password && (
          <p className="text-red-500 text-sm mb-4">
            {errors.password.message}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Login
        </button>

        
      </form>
    </div>
  );
};

export default Login;