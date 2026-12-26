import * as React from 'react';
import { toInputDate } from '../../../../utils/date';
import type { WeatherType } from '../../../../utils/constants';

type ModalDateProps = {
  date: WeatherType['date'];

  onChange: (value: Date) => void;
  onClose: () => void;
};

const ModalDate = (props: ModalDateProps): React.ReactNode => {
  const { date, onChange, onClose } = props;

  const [value, setValue] = React.useState<string>(toInputDate(date));

  const handleSubmit = () => {
    onChange(new Date(`${value}T12:00`));
    onClose();
  };

  return (
    <>
      <section className="container mx-auto overflow-y-auto max-h-[60vh] overscroll-contain">
        <div className="px-2 flex flex-wrap">
          <div className="w-full flex-none text-base">
            <div className="space-y-8">
              <div className="pt-2">
                <label htmlFor="obs-date">Date du comptage</label>
                <div className="mt-2">
                  <input
                    id="obs-date"
                    type="date"
                    name="obs-date"
                    aria-describedby="obs-date-help"
                    className="block w-full min-w-0 rounded-md bg-white py-1.5 px-3 text-base text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-natagora/40"
                    onChange={(e) => setValue(e.target.value)}
                    value={value}
                    max={toInputDate()}
                    required
                  />
                </div>
                <p id="obs-date-help" className="mt-1 text-sm text-gray-600">
                  Date à laquelle vos observations ont été effectuées. Elle ne
                  peut pas être dans le futur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-8 flex items-center justify-end gap-x-4 mb-8 md:mb-0">
        <button
          type="submit"
          className="px-6 py-2 font-semibold rounded-md bg-natagora text-white hover:bg-natagora/90 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
          onClick={handleSubmit}
        >
          Sauvegarder
        </button>
        <button
          type="button"
          className="py-2 px-6 font-semibold rounded-md border border-slate-200 hover:bg-slate-100 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
          onClick={onClose}
        >
          Annuler
        </button>
      </div>
    </>
  );
};

export default ModalDate;
