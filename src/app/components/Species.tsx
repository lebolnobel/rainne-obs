import * as React from 'react';
import HotspotPoint from './learn/HotspotPoint';
import Image from './Image';
import ErrorPage from './ErrorPage';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { NavLink } from 'react-router-dom';
import { useParams } from 'react-router';
import { species } from '../../utils/species';
import { scrollToTop } from '../../utils/misc';
import { GoArrowLeft } from 'react-icons/go';

const Species = (): React.ReactNode => {
  const { species: currentSpecies } = useParams();

  React.useEffect(() => {
    scrollToTop();
  }, [currentSpecies]);

  const isKnown =
    !!currentSpecies &&
    Object.prototype.hasOwnProperty.call(species, currentSpecies);

  useDocumentTitle(isKnown ? species[currentSpecies].name : 'Page introuvable');

  if (!isKnown) return <ErrorPage statusCode={404} />;

  const sp = species[currentSpecies];

  return (
    <div className="container px-10 py-6 mx-auto md:rounded-lg shadow-sm text-gray-800 bg-gray-50">
      <section className="mx-auto block">
        <h2 className="text-slate-500 uppercase">Nos espèces de batraciens</h2>

        <div className="flex pt-10">
          <div className="flex-auto">
            <HotspotPoint hotspots={sp.hotspots}>
              <Image
                src={sp.imageDetailUrl}
                alt={sp.name}
                description={sp.name}
                enableZoom={false}
              />
            </HotspotPoint>

            <div className="w-full flex-none">
              <div className="flex flex-col justify-center divide-y divide-slate-200 py-10">
                <div className="w-full max-w-3xl mx-auto">
                  <div className="relative pl-8 sm:pl-[9.5rem] py-6 group">
                    <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[8.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-natagora after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[8.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                      <div className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center mb-1 sm:mb-0 text-natagora">
                        Identification
                      </div>
                    </div>

                    <div className="text-slate-500">{sp.identification}</div>
                  </div>

                  <div className="relative pl-8 sm:pl-[9.5rem] py-6 group">
                    <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[8.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-natagora after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[8.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                      <div className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center mb-1 sm:mb-0 text-natagora">
                        Généralités
                      </div>
                    </div>

                    <div className="text-slate-500">{sp.generalities}</div>
                  </div>

                  <div className="relative pl-8 sm:pl-[9.5rem] py-6 group">
                    <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[8.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-natagora after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[8.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                      <div className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center mb-1 sm:mb-0 text-natagora">
                        Habitat
                      </div>
                    </div>
                    <div className="text-slate-500">{sp.place}</div>
                  </div>

                  <div className="relative pl-8 sm:pl-[9.5rem] py-6 group">
                    <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[8.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-natagora after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[8.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                      <div className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center mb-1 sm:mb-0 text-natagora">
                        Comportement
                      </div>
                    </div>
                    <div className="text-slate-500">{sp.behavior}</div>
                  </div>

                  <div className="relative pl-8 sm:pl-[9.5rem] py-6 group">
                    <div className="w-40 flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[8.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-natagora after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[8.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                      <div className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center mb-1 sm:mb-0 text-natagora">
                        Situation actuelle
                      </div>
                    </div>
                    <div className="text-slate-500">{sp.currentStatus}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-sm mb-10 rounded-lg bg-slate-100 p-4 text-slate-700">
              <p>
                Il s'agit d'une fiche d'identification utile en période de
                migration. En période nuptiale, d'autres critères peuvent
                s'ajouter pour certaines espèces. Vous pourriez en rencontrer
                durant vos sauvetages, mais les critères présentés restent
                corrects. Ces contenus ont été réalisées sur base des{' '}
                <a
                  href="https://rainne.natagora.be/herpetofaune/especes"
                  title="Rainne, Natagora"
                  className="text-natagora decoration-natagora/50 hover:decoration-2 hover:text-natagora/80 hover:decoration-inherit focus:outline-none focus:ring-2 focus:ring-natagora/40"
                >
                  fiches
                </a>{' '}
                disponible sur le site de Raînne.
              </p>
            </div>

            <div className="mx-auto text-center space-x-4 mt-6 text-base font-medium">
              <NavLink
                to="/obs"
                title="Revenir à mes observations"
                className="px-6 py-2 inline-flex font-semibold rounded-md border border-slate-200 hover:bg-slate-100 hover:shadow focus:outline-none focus:ring-2 focus:ring-natagora/40"
              >
                <GoArrowLeft size="24" className="mr-2" />
                Revenir à mes observations
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Species;
