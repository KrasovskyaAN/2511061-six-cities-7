import { Navigate } from 'react-router-dom';
import { AppRoute } from '../../const';
import { useAppSelector } from '../../hooks';
import Spinner from '../spinner/spinner';
import { selectAuthorizationStatus } from '../../store/selectors';

type PrivateRouteProps = {
  children: JSX.Element;
};

function PrivateRoute({ children }: PrivateRouteProps): JSX.Element {
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);

  if (authorizationStatus === 'UNKNOWN') {
    return <Spinner />;
  }

  return authorizationStatus === 'AUTH' ? children : <Navigate to={AppRoute.Login} />;
}

export default PrivateRoute;
