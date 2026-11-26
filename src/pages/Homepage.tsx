import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProducts } from '../features/products/productsSlice';
import { ProductCard } from '../components/ProductCard';
import { useTheme } from '../contexts/ThemeContext';

export function HomePage() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const filteredProducts = items.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div>
      <style>{`
        .product-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 20px;
        }
        @media (min-width: 768px) {
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .product-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }
      `}</style>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '24px',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '24px' }}>Danh sách sản phẩm</h1>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Tìm kiếm theo tên sản phẩm..."
          style={{
            padding: '10px 14px',
            borderRadius: '8px',
            border: `1px solid ${isDark ? '#475569' : '#cbd5e1'}`,
            backgroundColor: isDark ? '#1e293b' : '#ffffff',
            color: 'inherit',
            minWidth: '260px',
            fontSize: '14px',
          }}
        />
      </div>

      {status === 'loading' && <p>Đang tải danh sách sản phẩm...</p>}

      {status === 'failed' && (
        <p style={{ color: '#ef4444' }}>Lỗi: {error ?? 'Không thể tải sản phẩm'}</p>
      )}

      {status === 'succeeded' && filteredProducts.length === 0 && (
        <p>Không tìm thấy sản phẩm nào khớp với từ khóa &ldquo;{searchTerm}&rdquo;.</p>
      )}

      {status === 'succeeded' && filteredProducts.length > 0 && (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}