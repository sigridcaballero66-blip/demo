import axios from 'axios';
import { useSearchParams } from 'react-router';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header.jsx';
import { ProductsGrid } from './ProductsGrid.jsx';
import './HomePage.css';


export function HomePage( {cart, loadCart}) {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');
  const [products, setproducts] = useState([])

  useEffect(() => {
    const getHomeData = async () => {
      const urlPath = search ? `api/products?search=${search}` : '/api/products';
      const response = await axios.get(urlPath);
        setproducts(response.data);
    }
    getHomeData();
  }, [search]);

  return (
    <>
      <title>Ecommerce Project</title>

      <Header cart={cart}/>

      <div className="home-page">
        <ProductsGrid  products={products} loadCart={loadCart}/>
      </div>
    </>
  );
}