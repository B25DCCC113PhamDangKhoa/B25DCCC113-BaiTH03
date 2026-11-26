import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useAppDispatch } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import { useTheme } from '../contexts/ThemeContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
        borderRadius: '10px',
        padding: '16px',
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        gap: '12px',
      }}
    >
      <div>
        <Link
          to={`/products/${product.id}`}
          style={{
            display: 'flex',
            height: '180px',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '12px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            padding: '8px',
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
          />
        </Link>

        <div
          style={{
            fontSize: '12px',
            textTransform: 'uppercase',
            opacity: 0.7,
            marginBottom: '4px',
          }}
        >
          {product.category}
        </div>

        <Link
          to={`/products/${product.id}`}
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            fontWeight: 600,
            fontSize: '15px',
            textDecoration: 'none',
            color: 'inherit',
            minHeight: '42px',
          }}
        >
          {product.title}
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong style={{ fontSize: '17px', color: isDark ? '#38bdf8' : '#0284c7' }}>
          ${product.price.toFixed(2)}
        </strong>

        <button
          type="button"
          onClick={() => dispatch(addToCart(product))}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: '#0284c7',
            color: '#ffffff',
            fontWeight: 500,
          }}
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}