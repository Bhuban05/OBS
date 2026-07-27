import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { orderService } from '../services/orderService';
import Loader from '../components/Common/Loader';
import { FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const OrderSuccessPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const khaltiStatus = searchParams.get('status');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const data = await orderService.getOrderById(id);
      setOrder(data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!order) return <div className="text-center py-12">Order not found</div>;

  const isKhalti = order.payment_method === 'Khalti';

  const StatusIcon = () => {
    if (isKhalti && khaltiStatus === 'Completed') {
      return <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />;
    }
    if (isKhalti && (khaltiStatus === 'User canceled' || khaltiStatus === 'error')) {
      return <FiXCircle className="text-red-500 text-6xl mx-auto mb-4" />;
    }
    if (isKhalti && khaltiStatus === 'Pending') {
      return <FiClock className="text-yellow-500 text-6xl mx-auto mb-4" />;
    }
    return <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />;
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <StatusIcon />
        {isKhalti && khaltiStatus === 'Completed' && (
          <>
            <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
            <p className="text-gray-600 mb-4">Your Khalti payment has been completed.</p>
          </>
        )}
        {isKhalti && khaltiStatus === 'User canceled' && (
          <>
            <h1 className="text-3xl font-bold mb-2">Payment Canceled</h1>
            <p className="text-gray-600 mb-4">You canceled the Khalti payment. Your order is still pending.</p>
          </>
        )}
        {isKhalti && khaltiStatus === 'error' && (
          <>
            <h1 className="text-3xl font-bold mb-2">Payment Error</h1>
            <p className="text-gray-600 mb-4">Something went wrong with the payment. Please try again.</p>
          </>
        )}
        {(!isKhalti || !khaltiStatus) && (
          <>
            <h1 className="text-3xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-4">Thank you for your purchase.</p>
          </>
        )}
        <p className="text-lg mb-8">
          Order Number: <strong>{order.order_number}</strong>
        </p>
        
        <div className="bg-white rounded-lg shadow p-6 mb-8 text-left">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          
          <div className="space-y-2 mb-4">
            <p><strong>Order Status:</strong> {order.status}</p>
            <p><strong>Payment Method:</strong> {order.payment_method}</p>
            <p><strong>Payment Status:</strong> {order.is_paid ? 'Paid' : 'Pending'}</p>
          </div>
          
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Items Ordered:</h3>
            {order.OrderItems?.map((item) => (
              <div key={item.id} className="flex justify-between text-sm mb-1">
                <span>{item.title} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between font-bold">
              <span>Total Paid</span>
              <span>${parseFloat(order.total_price).toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <div className="space-x-4">
          <Link to="/my-orders" className="btn-primary inline-block">
            View My Orders
          </Link>
          <Link to="/books" className="btn-secondary inline-block">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;