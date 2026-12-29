import * as React from 'react';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  useRouteError,
  isRouteErrorResponse,
  NavLink,
  useNavigate,
} from 'react-router-dom';
import { scrollToTop } from '../../utils/misc';

type ErrorPageProps = {
  statusCode?: number;
  message?: string;
};

const ErrorPage = (props: ErrorPageProps): React.ReactNode => {
  const { statusCode, message } = props;

  const navigate = useNavigate();
  const error = useRouteError();
  const resolvedStatusCode = statusCode ?? 500;

  useDocumentTitle(
    resolvedStatusCode === 404 ? 'Page introuvable' : 'Une erreur est survenue',
  );

  React.useEffect(() => {
    scrollToTop();
  }, []);

  let errorMessage = message ?? 'Ahem...';

  if (isRouteErrorResponse(error)) {
    errorMessage = error.statusText || message || 'Une erreur est survenue';
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === 'string') {
    errorMessage = error;
  } else if (resolvedStatusCode === 404) {
    errorMessage = message ?? "Cette page n'existe pas.";
  }

  const reset = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <section>
      <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
        <div className="mx-auto max-w-screen-sm text-center">
          <h2 className="mb-4 text-7xl font-extrabold">Oups!</h2>
          <p className="mb-4 text-2xl font-semibold text-gray-900">
            {resolvedStatusCode === 404
              ? 'Page introuvable'
              : 'Une erreur est survenue'}
          </p>
          <p className="mb-4 text-lg font-light text-gray-500">
            {errorMessage}
          </p>

          <div className="flex gap-4 justify-center">
            <NavLink
              to="/"
              className="px-6 py-2 font-semibold rounded-md bg-natagora text-white hover:bg-natagora/90 hover:shadow focus:outline-none focus:ring-2 focus:ring-natagora/40"
            >
              Retour
            </NavLink>
            <button
              type="button"
              onClick={reset}
              className="px-6 py-2 font-semibold rounded-md bg-red-700 text-white hover:bg-red-600 hover:shadow focus:outline-none focus:ring-2 focus:ring-red-400/40"
            >
              Réinitialiser les données
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;
