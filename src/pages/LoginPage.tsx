import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface LocationState {
  from?: {
    pathname?: string;
  };
}

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const state = location.state as LocationState | null;
  const redirectTo = state?.from?.pathname || '/';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ok = login(username, password);
    if (ok) {
      setErrorMsg('');
      navigate(redirectTo, { replace: true });
    } else {
      setErrorMsg('Tên đăng nhập không được để trống và mật khẩu phải là "123456".');
    }
  };

  return (
    <div
      style={{
        maxWidth: '420px',
        margin: '32px auto',
        padding: '24px',
        borderRadius: '12px',
        border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
      }}
    >
      <h1 style={{ marginTop: 0, fontSize: '22px' }}>Đăng nhập ShopMini</h1>
      <p style={{ fontSize: '13px', opacity: 0.8 }}>
        Gợi ý test: nhập tên bất kỳ và mật khẩu <strong>123456</strong>.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <label htmlFor="username" style={{ display: 'block', marginBottom: '6px' }}>
            Tên đăng nhập
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ví dụ: khoa"
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '10px 12px',
              borderRadius: '8px',
              border: `1px solid ${isDark ? '#475569' : '#cbd5e1'}`,
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              color: 'inherit',
            }}
          />
        </div>

        <div>
          <label htmlFor="password" style={{ display: 'block', marginBottom: '6px' }}>
            Mật khẩu
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="123456"
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '10px 12px',
              borderRadius: '8px',
              border: `1px solid ${isDark ? '#475569' : '#cbd5e1'}`,
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              color: 'inherit',
            }}
          />
        </div>

        {errorMsg && (
          <div style={{ color: '#ef4444', fontSize: '14px' }}>{errorMsg}</div>
        )}

        <button
          type="submit"
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: '#0284c7',
            color: '#ffffff',
            fontWeight: 600,
          }}
        >
          Đăng nhập
        </button>
      </form>
    </div>
  );
}