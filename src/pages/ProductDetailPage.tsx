import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import { fetchProducts } from '../features/products/productsSlice';
import { useTheme } from '../contexts/ThemeContext';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const storeProducts = useAppSelector((state) => state.products.items);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [notFound, setNotFound] = useState<boolean>(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const productId = Number(id);
    if (!id || Number.isNaN(productId)) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    const fromStore = storeProducts.find((item) => item.id === productId);
    if (fromStore) {
      setProduct(fromStore);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json() as Promise<Product>;
      })
      .then((data) => {
        if (!active) return;
        if (!data || !data.id) {
          setNotFound(true);
        } else {
          setProduct(data);
        }
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    if (storeProducts.length === 0) {
      void dispatch(fetchProducts());
    }

    return () => {
      active = false;
    };
  }, [id, storeProducts, dispatch]);

  if (loading) {
    return <p>Đang tải chi tiết sản phẩm...</p>;
  }

  if (notFound || !product) {
    return (
      <div>
        <h2>Không tìm thấy sản phẩm</h2>
        <Link to="/">Quay lại trang chủ</Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginBottom: '20px',
          textDecoration: 'none',
          color: isDark ? '#38bdf8' : '#0284c7',
        }}
      >
        ← Quay lại danh sách sản phẩm
      </Link>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px',
          backgroundColor: isDark ? '#1e293b' : '#ffffff',
          border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
          borderRadius: '12px',
          padding: '24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            padding: '24px',
            minHeight: '280px',
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: '300px', maxWidth: '100%', objectFit: 'contain' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <span style={{ fontSize: '13px', textTransform: 'uppercase', opacity: 0.7 }}>
            {product.category}
          </span>
          <h1 style={{ margin: 0, fontSize: '24px' }}>{product.title}</h1>
          <strong style={{ fontSize: '26px', color: isDark ? '#38bdf8' : '#0284c7' }}>
            ${product.price.toFixed(2)}
          </strong>
          <p style={{ lineHeight: 1.6, margin: 0 }}>{product.description}</p>

          <div style={{ marginTop: '12px' }}>
            <button
              type="button"
              onClick={() => dispatch(addToCart(product))}
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: '#0284c7',
                color: '#ffffff',
                fontSize: '15px',
                fontWeight: 600,
              }}
            >
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}