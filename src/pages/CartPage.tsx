import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  removeFromCart,
  selectCartItems,
  selectTotalPrice,
  selectTotalQuantity,
  updateQuantity,
} from '../features/cart/cartSlice';
import { useTheme } from '../contexts/ThemeContext';

export function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const totalQuantity = useAppSelector(selectTotalQuantity);
  const totalPrice = useAppSelector(selectTotalPrice);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 16px' }}>
        <h2>Giỏ hàng đang trống</h2>
        <p>Hãy chọn thêm sản phẩm ở trang chủ nhé.</p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginTop: '12px',
            padding: '10px 18px',
            borderRadius: '8px',
            textDecoration: 'none',
            backgroundColor: '#0284c7',
            color: '#ffffff',
          }}
        >
          Đi mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Giỏ hàng của bạn</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {cartItems.map(({ product, quantity }) => (
          <div
            key={product.id}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              padding: '16px',
              borderRadius: '10px',
              border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 280px' }}>
              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: '64px',
                  height: '64px',
                  objectFit: 'contain',
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                  padding: '4px',
                }}
              />
              <div>
                <Link
                  to={`/products/${product.id}`}
                  style={{ fontWeight: 600, textDecoration: 'none', color: 'inherit' }}
                >
                  {product.title}
                </Link>
                <div style={{ fontSize: '14px', opacity: 0.8, marginTop: '4px' }}>
                  Đơn giá: ${product.price.toFixed(2)}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                type="button"
                onClick={() =>
                  dispatch(updateQuantity({ productId: product.id, quantity: quantity - 1 }))
                }
                style={{ width: '32px', height: '32px', cursor: 'pointer' }}
              >
                -
              </button>
              <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 600 }}>
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  dispatch(updateQuantity({ productId: product.id, quantity: quantity + 1 }))
                }
                style={{ width: '32px', height: '32px', cursor: 'pointer' }}
              >
                +
              </button>

              <strong style={{ minWidth: '80px', textAlign: 'right' }}>
                ${(product.price * quantity).toFixed(2)}
              </strong>

              <button
                type="button"
                onClick={() => dispatch(removeFromCart(product.id))}
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: '#ef4444',
                  color: '#ffffff',
                }}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: '24px',
          padding: '20px',
          borderRadius: '10px',
          border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
          backgroundColor: isDark ? '#1e293b' : '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div>
          <div>Tổng số lượng sản phẩm: <strong>{totalQuantity}</strong></div>
          <div style={{ fontSize: '20px', marginTop: '6px' }}>
            Tổng tiền:{' '}
            <strong style={{ color: isDark ? '#38bdf8' : '#0284c7' }}>
              ${totalPrice.toFixed(2)}
            </strong>
          </div>
        </div>

        <Link
          to="/checkout"
          style={{
            padding: '12px 20px',
            borderRadius: '8px',
            textDecoration: 'none',
            backgroundColor: '#0284c7',
            color: '#ffffff',
            fontWeight: 600,
          }}
        >
          Tiến hành thanh toán
        </Link>
      </div>
    </div>
  );
}