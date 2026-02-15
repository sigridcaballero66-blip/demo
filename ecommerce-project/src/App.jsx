import { Routes, Route } from 'react-router';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { HomePage } from './pages/home/HomePage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import './App.css'
window.axios = axios;

axios.post('/api/reset');
function App() {
  const [cart, setCart] = useState([])

  const loadCart = async () => {
      const response = await axios.get('http://localhost:3000/api/cart-items?expand=product');
      setCart(response.data);
    }
  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart}/>} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>} />
      <Route path="orders" element={<OrdersPage cart={cart} loadCart={loadCart}/>} />
    </Routes>
  )             
}

export default App
