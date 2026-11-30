import './spinner.css';

function Spinner(): JSX.Element {
  return (
    <div className="spinner-overlay">
      <div className="spinner">
        <div className="spinner__ring"></div>
        <div className="spinner__ring spinner__ring--inner"></div>
      </div>
      <p className="spinner__text">Loading...</p>
    </div>
  );
}

export default Spinner;
