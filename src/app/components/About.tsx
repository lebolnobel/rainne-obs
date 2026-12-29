import * as React from 'react';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { MENU } from '../../utils/constants';
import { scrollToTop } from '../../utils/misc';
import { GoArrowRight } from 'react-icons/go';
import { NavLink } from 'react-router-dom';

const Learn = (): React.ReactNode => {
  useDocumentTitle(MENU.ABOUT.title);

  React.useEffect(() => {
    scrollToTop();
  }, []);

  return (
    <div className="container px-10 py-6 mx-auto md:rounded-lg shadow-sm text-gray-800 bg-gray-50">
      <section className="mx-auto text-base pb-6">
        <h2 className="text-slate-500 uppercase">
          À propos de l'application de comptage
        </h2>

        <div className="pt-10">
          <h3 className="text-2xl font-medium text-slate-900 mb-2 uppercase">
            À propos
          </h3>
          <div className="">
            Cette application est à destination des volontaires lors des
            opérations de{' '}
            <a
              href="https://www.natagora.be/sauvetage-des-batraciens"
              className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              sauvetage des batraciens
            </a>
            <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>,
            une initiative de Natagora. Cette application permet de facilement
            faire le compte des batraciens présents sur le site. Une fois la
            session terminée, les données devront être encodées sur le site{' '}
            <a
              href="https://www.observations.be"
              className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              Observations.be
            </a>
            <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>.
            A titre informatif, pour l'heure, la plateforme Observations.be ne
            permet pas de connexion directe par une application tierce et donc
            un synchronisation automatique.
          </div>
        </div>

        <div className="pt-10">
          <h3 className="text-2xl font-medium text-slate-900 mb-2 uppercase">
            Une application de comptage ?
          </h3>
          <div className="">
            <p className="pb-2">
              Cette application remplace le bloc note traditionnel qui prend
              l'eau et qu'on salit. On a toujours notre téléphone sur soi alors
              pourquoi ne pas l'utiliser&nbsp;? Cette application permet de
              tenir le compte du nombre d'individus rencontrés lors des
              sauvetages de batraciens. L'application permet également de se
              remémorer les critères d'identification des différentes espèces
              qu'on est susceptible de rencontrer.
            </p>

            <p className="pb-2">
              Les données sont sauvegardées sur votre téléphone directement
              (localstorage). Une fois rentré·e au chaud, vous pourrez encoder
              les observations de votre site dans le projet{' '}
              <a
                href="https://observations.be/projects/16/locations/?"
                className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                target="_blank"
                rel="noopener noreferrer"
              >
                "Amphibiens sur la route"
              </a>
              <span className="sr-only">
                {' '}
                (ouvre dans une nouvelle fenêtre)
              </span>
              , sur Observations.be. Gardez à l'esprit que{' '}
              <strong>
                lorsque vous démarrez une nouvelle session, les données seront
                supprimées
              </strong>{' '}
              (elles restent disponibles dans l'
              <NavLink
                to="/history"
                className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              >
                historique
              </NavLink>
              ). Assurez-vous de les avoir encodées ou copiées en utilisant le
              bouton prévu à cet effet. Les données resteront disponibles tant
              qu'une nouvelle session n'a pas été démarrée.
            </p>

            <p className="pb-2">
              Pour installer l'application sur votre smartphone, il vous suffit
              d'ouvrir les paramètres de votre navigateur. Un bouton "Installer"
              ou "Ajouter à l'écran d'accueil" devrait apparaître. Cliquez
              dessus et suivez les instructions. Vous pouvez également mettre le
              lien de ce site dans vos favoris de votre navigateur.
            </p>

            <div className="text-center mx-auto w-3/4 mt-6 font-medium">
              <NavLink
                className="px-6 py-2 font-semibold rounded-md bg-natagora text-white hover:bg-natagora/90 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
                to="/obs"
              >
                Compter vos observations
                <GoArrowRight size="24" className="ml-2" />
              </NavLink>
            </div>
          </div>
        </div>

        <div className="pt-10">
          <h3 className="text-2xl font-medium text-slate-900 mb-2 uppercase">
            Qui développe ce projet ?
          </h3>
          <div className="">
            <p className="pb-2">
              Cette application a été créée par{' '}
              <a
                href="https://lionellebon.be"
                className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lionel Lebon
              </a>
              <span className="sr-only">
                {' '}
                (ouvre dans une nouvelle fenêtre)
              </span>{' '}
              dans le cadre des sauvetages de batraciens organisé par{' '}
              <a
                href="https://www.natagora.be/sauvetage-des-batraciens"
                className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                target="_blank"
                rel="noopener noreferrer"
              >
                Natagora
              </a>
              <span className="sr-only">
                {' '}
                (ouvre dans une nouvelle fenêtre)
              </span>
              . Le code source est disponible sur{' '}
              <a
                href="https://github.com/lebolnobel/rainne-obs"
                className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <span className="sr-only">
                {' '}
                (ouvre dans une nouvelle fenêtre)
              </span>{' '}
              où vous pourrez contribuer au projet, corriger une erreur ou
              suggérer une amélioration.
            </p>

            <p className="pb-2">
              Vous pouvez contribuer à cette application en remontant vos{' '}
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSe8jvJ6d8oDc7l_PrgGx4LVjg-jvWD2-_msf-bpdDWvLAlAqQ/viewform?usp=dialog"
                className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                target="_blank"
                rel="noopener noreferrer"
              >
                feedbacks
              </a>
              <span className="sr-only">
                {' '}
                (ouvre dans une nouvelle fenêtre)
              </span>{' '}
              d'utilisation.
            </p>
          </div>
        </div>

        <div className="pt-10">
          <h3 className="text-2xl font-medium text-slate-900 mb-2 uppercase">
            Remerciements
          </h3>
          <div className="">
            <p className="pb-2">
              Un tout grand merci à l'ensemble des photographes qui ont bien
              voulu se prêter au jeu et proposer leurs photos pour l'application
              : Adrien Goffin, Aurélie Robise, F. Gries, Karl Gillebert, Lionel
              Lebon, Simon Aucremanne et Thierry Kinet.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-8 sm:space-y-0 mt-8">
          <figure className="text-center mx-auto px-8 w-48">
            <a
              href="https://rainne.natagora.be"
              className="text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="./assets/img/rainne/logo.svg" alt="" loading="lazy" />
              <figcaption className="mt-2 text-sm text-center text-gray-500">
                Rainne, Pôle herpétologique
                <span className="sr-only">
                  {' '}
                  (ouvre dans une nouvelle fenêtre)
                </span>
              </figcaption>
            </a>
          </figure>

          <figure className="text-center mx-auto px-8 w-48">
            <a
              href="https://www.natagora.be"
              className="text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="./assets/img/natagora/logo.png" alt="" loading="lazy" />
              <figcaption className="mt-2 text-sm text-center text-gray-500">
                Natagora, ASBL
                <span className="sr-only">
                  {' '}
                  (ouvre dans une nouvelle fenêtre)
                </span>
              </figcaption>
            </a>
          </figure>
        </div>
      </section>
    </div>
  );
};

export default Learn;
