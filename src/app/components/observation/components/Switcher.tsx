import * as React from 'react';
import { GoArrowLeft, GoArrowRight } from 'react-icons/go';
import { MIGRATION } from '../../../../utils/constants';
import type { MigrationType } from '../../../../utils/constants';

type SwitcherType = {
  migration: MigrationType;
  totalAller: number;
  totalRetour: number;
  setMigration: (key: MigrationType) => void;
};

const Switcher = (props: SwitcherType): React.ReactNode => {
  const { migration, totalAller, totalRetour, setMigration } = props;

  const className = (isActive: boolean) =>
    `text-center w-full rounded py-2 px-4 text-sm font-medium transition-colors motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-natagora/40 ${
      isActive
        ? 'text-white bg-natagora/80'
        : 'text-gray-400 hover:bg-gray-50/10'
    }`;

  return (
    <div
      role="group"
      aria-label="Sens de la migration"
      className="shadow-card relative w-full max-w-80 mx-auto flex select-none items-center justify-center gap-2 rounded-md bg-gray-600 p-1"
    >
      <button
        type="button"
        aria-pressed={migration === MIGRATION.ALLER}
        onClick={() => setMigration(MIGRATION.ALLER)}
        className={className(migration === MIGRATION.ALLER)}
      >
        Aller ({totalAller})
        <GoArrowRight size="18" className="ml-[6px] inline-flex" />
      </button>

      <button
        type="button"
        aria-pressed={migration === MIGRATION.RETOUR}
        onClick={() => setMigration(MIGRATION.RETOUR)}
        className={className(migration === MIGRATION.RETOUR)}
      >
        <GoArrowLeft size="18" className="mr-[6px] inline-flex" />
        Retour ({totalRetour})
      </button>
    </div>
  );
};

export default Switcher;
