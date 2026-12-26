import * as React from 'react';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { NavLink } from 'react-router-dom';

const Home = (): React.ReactNode => {
  useDocumentTitle();

  return (
    <div className="container px-10 py-6 mx-auto md:rounded-lg shadow-sm text-gray-800 bg-gray-50">
      <section className="mx-auto block">
        <h2 className="text-slate-500 uppercase">
          Application de comptage pour l'opération de sauvetage
        </h2>

        <div className="flex pt-10">
          <figure className="flex-none md:w-36 relative" role="none">
            <img
              src="/assets/img/rainne/logo.svg"
              alt=""
              title="Raînne"
              className="absolute inset-0 w-full object-cover"
              loading="lazy"
            />
          </figure>
          <div className="flex-auto md:px-6">
            <div className="flex flex-wrap">
              <h3 className="flex-auto text-2xl font-medium text-slate-900 mb-2 uppercase">
                Bienvenue
              </h3>
              <div className="w-full flex-none text-base">
                <p className="pb-2">
                  Aidez-vous lors du comptage sur le terrain&nbsp;! Cette
                  application vous permet en quelques clics de garder le compte
                  des individus que vous avez croisé lors de vos soirées
                  pluvieuses, comme un bloc-note numérique. Une fois rentré·e au
                  chaud, vous pourrez encoder les observations de votre site
                  dans le projet{' '}
                  <a
                    href="https://observations.be/projects/16/locations/?"
                    title="Projet sur Observations.be"
                    className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                  >
                    "Amphibiens sur la route"
                  </a>
                  , sur Observations.be. Merci d'utiliser le lien actif unique
                  de votre site, repris sur la{' '}
                  <a
                    href="https://www.natagora.be/sauvetage-des-batraciens"
                    title="Carte interactives de l'ensemble des sites de sauvetage de batraciens"
                    className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                  >
                    carte interactive des sauvetages.
                  </a>
                </p>
                <p className="pb-2">
                  Au début de chaque sortie, n'oubliez pas de démarrer une
                  nouvelle session lors d'un nouveau comptage. Cliquez sur le "
                  <span aria-hidden="true">⟳</span>
                  <span className="sr-only">
                    bouton "Nouvelle session de comptage"
                  </span>
                  " en haut à droite dans l'onglet "Compter".{' '}
                  <NavLink
                    to="/about"
                    title="A propos de l'application"
                    className="underline text-natagora font-medium decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                  >
                    En savoir plus&nbsp;?
                  </NavLink>
                </p>

                <p className="pb-2">
                  <em>
                    Cette application ne remplace en aucun cas l'encodage sur la
                    plateforme observations.be&nbsp;!
                  </em>
                </p>
              </div>
            </div>

            <div className="pb-6 mb-6 md:border-b md:border-slate-200"></div>

            <div className="flex flex-col items-start gap-4 text-base font-medium md:flex-row">
              <div className="flex-auto flex flex-col items-start gap-4 md:flex-row">
                <NavLink
                  className="shrink-0 px-6 py-2 font-semibold rounded-md bg-natagora text-white hover:bg-natagora/90 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
                  title="Compter des observations"
                  to="/obs"
                >
                  Compter vos observations !
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
