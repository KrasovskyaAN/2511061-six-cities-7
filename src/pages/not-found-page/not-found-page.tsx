import { Link } from 'react-router-dom';
import Header from '../../components/header/header';

function NotFoundPage(): JSX.Element {
  return (
    <div className="page page--gray page--main">
      <Header />
      <main className="page__main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 100px)' }}>
        <div
          style={{
            textAlign: 'center',
            padding: '60px 40px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)',
            maxWidth: '520px',
            width: '100%',
            margin: '20px'
          }}
        >
          <h1
            style={{
              fontSize: '140px',
              fontWeight: 800,
              lineHeight: 1,
              margin: '0 0 20px 0',
              color: '#4481c3',
              textShadow: '4px 4px 0 rgba(68, 129, 195, 0.15)',
              fontFamily: 'Rubik, sans-serif',
              letterSpacing: '-2px'
            }}
          >
            404
          </h1>
          <h2
            style={{
              fontSize: '28px',
              fontWeight: 700,
              color: '#1a1a1a',
              margin: '0 0 15px 0',
              fontFamily: 'Rubik, sans-serif'
            }}
          >
            Page not found
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: '#666666',
              margin: '0 0 35px 0',
              lineHeight: 1.5,
              fontFamily: 'Rubik, sans-serif'
            }}
          >
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link
            to="/"
            className="button"
            style={{
              display: 'inline-block',
              padding: '16px 32px',
              backgroundColor: '#4481c3',
              color: '#ffffff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '16px',
              transition: 'background-color 0.2s',
              fontFamily: 'Rubik, sans-serif',
              border: 'none',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#3466a1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#4481c3';
            }}
          >
            Go to main page
          </Link>
        </div>
      </main>
    </div>
  );
}

export default NotFoundPage;
