import { Link } from 'react-router-dom';

function NotFoundPage(): JSX.Element {
  return (
    <div className="page page--gray page--main">
      <main className="page__main">
        <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
          <h1 style={{ fontSize: '96px', margin: 0 }}>404</h1>
          <p style={{ fontSize: '24px', margin: '16px 0 32px' }}>Page not found</p>
          <Link to="/">Go to main page</Link>
        </div>
      </main>
    </div>
  );
}

export default NotFoundPage;
