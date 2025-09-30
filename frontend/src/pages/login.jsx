import { User } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slices/authSlice.js"

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { isAuthenticated } = useSelector((store) => store.auth)


  const handleSubmit = async (e) => {
    try{
      e.preventDefault();
      const formData = new FormData(e.target);
      
      const data = {
        email: formData.get("email"),
        password: formData.get("password")
      }
      const response = await dispatch(loginUser(data)).unwrap();
      setSuccess(response.message || "Login in...");     
    }catch(error){
      setError(error || "Invalid credentials");
    }
  }
  
  useEffect(() =>{
    if(isAuthenticated){
      setTimeout(() => navigate("/dashboard"), 1500);
    }
  }, [isAuthenticated, navigate]);
    
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          
          {/* Icon & Title */}
          <div className="text-center mb-6">
            <div className="w-14 h-14 border-2 border-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md hover:shadow-lg transition-all duration-300">
              <User className="w-7 h-7 text-indigo-500" />
            </div>
            <h1 className="text-2xl font-semibold text-gray-800 mb- 2">Welcome back</h1>
            <p className="text-gray-600 text-sm max-w-xs mx-auto leading-relaxed">
              Sign in to your account to continue
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 transition-colors duration-200">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl 
                    text-gray-900 placeholder-gray-400 text-sm
                    focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-blue-500 focus:from-white focus:to-white
                    hover:border-gray-300 transition-all duration-300"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors duration-200">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl 
                    text-gray-900 placeholder-gray-400 text-sm
                    focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-blue-500 focus:from-white focus:to-white
                    hover:border-gray-300 transition-all duration-300"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Sign In
            </button>
          </form>

          {/* Feedback message */}
          {success && (
            <div className="mt-4 mb-4 text-sm text-center p-2 rounded-lg bg-green-50 text-green-700 border border-green-200">
              <p className="text-sm text-green-600">{success}</p>
            </div>
          )}

          {error && (
            <div className="mt-4 mb-4 text-sm text-center p-2 rounded-lg bg-red-50 text-red-700 border border-red-200">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Link */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:underline">
              Create one
            </Link>
          </p>       

        </div>
      </div>
    </div>
  );
};

export default Login;