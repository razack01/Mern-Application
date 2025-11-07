
import Login from './pages/Login'
 import '../src/App.css'
import Register from './pages/Register'
import { BrowserRouter as Router, Routes, Route,useLocation,Navigate} from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PrivateRoute from './pages/PrivateRoute';
import { useEffect, useState } from 'react';
import Dashboard from './pages/Dashboard';
import EditProfile from './pages/EditProfile';
import ProductListing from './containers/ProductListing';
import ProductDetails from './containers/ProductDetails';
// import BuyProduct from './containers/BuyProduct';
import ListUsers from './containers/ListUsers';
import AddUser from './containers/AddUsers';
import ViewUser from './containers/ViewUser';
import EditUser from './containers/EditUser';

function App() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, [location]);

  console.log("isAuthenticated", isAuthenticated)
  return (
    <>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme='dark'
      />
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
        
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<PrivateRoute><EditProfile/></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        {/* <Route path="/products" element={<PrivateRoute><ProductListing /></PrivateRoute>} /> */}
        <Route path="/product/:productId" element={<PrivateRoute><ProductDetails /></PrivateRoute>} />
        {/* <Route path="/buy-product" element={<PrivateRoute><BuyProduct /></PrivateRoute>} /> */}
        <Route path="/users" element={<PrivateRoute><ListUsers /></PrivateRoute>} />
        <Route path="/users/add" element={<PrivateRoute><AddUser/></PrivateRoute>} />
        <Route path="/users/view/:id" element={<PrivateRoute><ViewUser /></PrivateRoute>} />
        <Route path="/users/edit/:id" element={<PrivateRoute><EditUser /></PrivateRoute>} />

      </Routes>
     </>
  );
}
export default App;

