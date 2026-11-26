import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useAppSelector } from '../app/hooks';
import { selectTotalQuantity } from '../features/cart/cartSlice';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const totalQuantity = useAppSelector(selectTotalQuantity);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isDark = theme === 'dark';

  return (
    <header
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '14px 24px',
        borderBottom: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <Link
          to="/"
          style={{
            fontWeight: 700,
            fontSize: '20px',
            textDecoration: 'none',
            color: isDark ? '#38bdf8' : '#0284c7',
          }}
        >
          ShopMini
        </Link>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          Trang chủ
        </Link>
        <Link to="/cart" style={{ textDecoration: 'none', color: 'inherit' }}>
          Giỏ hàng ({totalQuantity})
        </Link>
        <Link to="/checkout" style={{ textDecoration: 'none', color: 'inherit' }}>
          Thanh toán
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={toggleTheme}
          style={{
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid #94a3b8',
            cursor: 'pointer',
            backgroundColor: isDark ? '#334155' : '#f1f5f9',
            color: isDark ? '#f8fafc' : '#0f172a',
          }}
        >
          {theme === 'light' ? 'Chế độ Tối' : 'Chế độ Sáng'}
        </button>

        {user ? (
          <>
            <span>Xin chào, <strong>{user.username}</strong></span>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: '#ef4444',
                color: '#ffffff',
              }}
            >
              Đăng xuất
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              backgroundColor: '#0284c7',
              color: '#ffffff',
            }}
          >
            Đăng nhập
          </Link>
        )}
      </div>
    </header>
  );
}