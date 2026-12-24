import * as React from 'react';
import { GoCopy, GoGear } from 'react-icons/go';
import { RiResetLeftLine } from 'react-icons/ri';

type ObsHeaderProps = {
  onAction: (type: null | 'session' | 'weather' | 'copy' | 'settings') => void;
};

const HeaderAction = (props: ObsHeaderProps): React.ReactNode => {
  const { onAction } = props;

  return (
    <div className="flex basis-1/2 justify-end">
      <div className="space-x-2">
        <button
          type="button"
          title="Copier vos données au format textuel"
          aria-label="Copier vos données au format textuel"
          aria-haspopup="dialog"
          className="shadow-card w-10 h-10 sm:w-12 sm:h-12 mx-auto cursor-pointer select-none rounded-md bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-natagora/40"
          onClick={() => {
            onAction('copy');
          }}
        >
          <GoCopy size="24" className="text-gray-50 inline-flex" />
        </button>
        <button
          type="button"
          title="Paramètres du site de sauvetage"
          aria-label="Paramètres du site de sauvetage"
          aria-haspopup="dialog"
          className="shadow-card w-10 h-10 sm:w-12 sm:h-12 mx-auto cursor-pointer select-none rounded-md bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-natagora/40"
          onClick={() => {
            onAction('settings');
          }}
        >
          <GoGear size="24" className="text-gray-50 inline-flex" />
        </button>
        <button
          type="button"
          title="Nouvelle session de comptage"
          aria-label="Nouvelle session de comptage"
          aria-haspopup="dialog"
          className="shadow-card w-10 h-10 sm:w-12 sm:h-12 mx-auto cursor-pointer select-none rounded-md bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-natagora/40"
          onClick={() => {
            onAction('session');
          }}
        >
          <RiResetLeftLine size="24" className="text-gray-50 inline-flex" />
        </button>
      </div>
    </div>
  );
};

export default HeaderAction;
