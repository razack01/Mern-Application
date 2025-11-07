import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  console.log("children" ,children)
  const token = localStorage.getItem('token');

  return token ? children : <Navigate to="/" />;
};

export default PrivateRoute;
