import * as React from 'react';
import { GoHeart } from 'react-icons/go';

const Footer = (): React.ReactNode => {
  return (
    <footer className="pt-6 pb-6 text-center text-xs text-gray-600">
      <p className="text-balance">
        Fait avec{' '}
        <GoHeart
          role="img"
          aria-hidden={false}
          aria-label="amour"
          className="inline-flex"
        />
        , réalisé pour l'opération de{' '}
        <a
          href="https://www.natagora.be/sauvetage-des-batraciens"
          className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sauvetage des batraciens
        </a>
        <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>,
        pour{' '}
        <a
          href="https://www.natagora.be/"
          className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
          target="_blank"
          rel="noopener noreferrer"
        >
          Natagora
        </a>
        <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>
      </p>

      <p className="flex items-center justify-center">
        <ul className=" font-base flex justify-center items-center flex-wrap gap-2 sm:gap-3">
          <li className="flex items-center text-natagora">
            <a
              href="https://github.com/lebolnobel/plecotus-quiz"
              className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 transition motion-reduce:transition-none duration-400 ease-in-out hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{' '}
            <span className="sr-only">(ouvre dans une nouvelle fenêtre)</span>
          </li>

          <li className="flex items-center text-natagora">
            <a
              href="/#"
              className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 transition motion-reduce:transition-none duration-400 ease-in-out hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vie privée & RGPD
            </a>{' '}
            <span className="sr-only">(ouvre dans une nouvelle fenêtre)</span>
          </li>

          <li className="flex items-center text-natagora">
            <a
              href="/#"
              className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 transition motion-reduce:transition-none duration-400 ease-in-out hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              Mentions légales
            </a>{' '}
            <span className="sr-only">(ouvre dans une nouvelle fenêtre)</span>
          </li>

          <li className="flex items-center text-natagora">
            <a
              href="/#"
              className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 transition motion-reduce:transition-none duration-400 ease-in-out hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              Déclaration d'accessibilité
            </a>{' '}
            <span className="sr-only">(ouvre dans une nouvelle fenêtre)</span>
          </li>

          <li className="flex items-center text-natagora">
            <a
              href="/#"
              className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 transition motion-reduce:transition-none duration-400 ease-in-out hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              Licence
            </a>{' '}
            <span className="sr-only">(ouvre dans une nouvelle fenêtre)</span>
          </li>
        </ul>
      </p>
    </footer>
  );
};

export default Footer;
