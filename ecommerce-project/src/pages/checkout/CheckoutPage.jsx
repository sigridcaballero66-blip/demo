import axios from 'axios';
import { useState, useEffect } from 'react';
import { OrderSummary } from './OrderSummary.jsx';
import { PaymentSummery } from './PaymentSummary.jsx';
import './checkout-header.css';
import './CheckoutPage.css';
import { CheckoutHeader } from './CheckoutHeader.jsx';
export function CheckoutPage({ cart , loadCart}) {

  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState([null]);

  useEffect(() => {
    const fetchCheckoutData = async () => {
      let response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
      setDeliveryOptions(response.data);

      response = await axios.get('/api/payment-summary')
      setPaymentSummary(response.data);
    }
    fetchCheckoutData();
      
  }, [cart])


  useEffect(() => {
      const fetchPaymentSummary = async () => {
        const  response = await axios.get('/api/payment-summary')
        setPaymentSummary(response.data);
      }

        fetchPaymentSummary();

    }, [cart])

  return (
    <>
      <title>Checkout</title>

      <CheckoutHeader cart={cart}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">

          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart}/>

          <PaymentSummery paymentSummary={paymentSummary} loadCart={loadCart}/>
        </div>
      </div>
    </>
  );
}