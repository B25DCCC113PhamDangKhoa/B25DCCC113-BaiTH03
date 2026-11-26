import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '48px 16px' }}>
      <h1 style={{ fontSize: '48px', margin: '0 0 12px' }}>404</h1>
      <p style={{ fontSize: '18px' }}>Trang bạn tìm kiếm không tồn tại.</p>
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
        Về trang chủ
      </Link>
    </div>
  );
}