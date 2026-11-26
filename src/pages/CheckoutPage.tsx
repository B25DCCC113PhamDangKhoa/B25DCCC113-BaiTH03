import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  clearCart,
  selectCartItems,
  selectTotalPrice,
  selectTotalQuantity,
} from '../features/cart/cartSlice';
import { useTheme } from '../contexts/ThemeContext';

export function CheckoutPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const totalQuantity = useAppSelector(selectTotalQuantity);
  const totalPrice = useAppSelector(selectTotalPrice);
  const [orderSuccess, setOrderSuccess] = useState<boolean>(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handlePlaceOrder = () => {
    dispatch(clearCart());
    setOrderSuccess(true);
  };

  if (orderSuccess) {
    return (
      <div
        style={{
          padding: '28px',
          borderRadius: '12px',
          border: '1px solid #22c55e',
          backgroundColor: isDark ? '#14532d' : '#f0fdf4',
        }}
      >
        <h2 style={{ marginTop: 0, color: isDark ? '#86efac' : '#15803d' }}>
          Đặt hàng thành công!
        </h2>
        <p>Cảm ơn bạn đã mua sắm tại ShopMini. Giỏ hàng của bạn đã được làm trống.</p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginTop: '8px',
            padding: '10px 16px',
            borderRadius: '8px',
            textDecoration: 'none',
            backgroundColor: '#0284c7',
            color: '#ffffff',
          }}
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '24px',
        borderRadius: '12px',
        border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
      }}
    >
      <h1 style={{ marginTop: 0 }}>Thanh toán đơn hàng</h1>

      {cartItems.length === 0 ? (
        <div>
          <p>Không có sản phẩm nào trong giỏ hàng để thanh toán.</p>
          <Link to="/">Quay về trang chủ</Link>
        </div>
      ) : (
        <>
          <ul style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
            {cartItems.map(({ product, quantity }) => (
              <li key={product.id}>
                {product.title} × {quantity} —{' '}
                <strong>${(product.price * quantity).toFixed(2)}</strong>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '16px', fontSize: '16px' }}>
            <div>Tổng số lượng: <strong>{totalQuantity}</strong></div>
            <div style={{ marginTop: '6px', fontSize: '20px' }}>
              Tổng thanh toán:{' '}
              <strong style={{ color: isDark ? '#38bdf8' : '#0284c7' }}>
                ${totalPrice.toFixed(2)}
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            style={{
              marginTop: '20px',
              padding: '12px 24px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontSize: '16px',
              fontWeight: 600,
            }}
          >
            Đặt hàng
          </button>
        </>
      )}
    </div>
  );
}