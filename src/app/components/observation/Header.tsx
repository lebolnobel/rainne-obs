import * as React from 'react';
import Switcher from './components/Switcher';
import Modal from './components/Modal';
import TemperaturePicker from './components/TemperaturePicker';
import WeatherPicker from './components/WeatherPicker';
import ModalClipboard from './components/ModalClipboard';
import HeaderAction from './components/Action';
import ModalDate from './components/ModalDate';
import ModalSettings from './components/ModalSettings';
import { GoCalendar, GoGear, GoNumber } from 'react-icons/go';
import { RiResetLeftLine } from 'react-icons/ri';
import { TbTemperatureCelsius } from 'react-icons/tb';
import { TiWeatherShower } from 'react-icons/ti';
import { readableDate } from '../../../utils/date';
import {
  MIGRATION,
  defaultWeather,
  defaultSpeciesCounter,
  Rain,
  Weather,
  Wind,
} from '../../../utils/constants';
import type { SpeciesCounterType } from '../../../utils/species';
import type {
  MigrationType,
  SettingsType,
  WeatherType,
} from '../../../utils/constants';

type ObsHeaderProps = {
  counters: SpeciesCounterType;
  weather: WeatherType;
  migration: MigrationType;
  settings: SettingsType;
  setMigration: (key: MigrationType) => void;
  setCounters: (value: SpeciesCounterType) => void;
  setWeather: (value: WeatherType) => void;
  setSettings: (value: SettingsType) => void;
};

const ObsHeader = (props: ObsHeaderProps): React.ReactNode => {
  const {
    counters,
    weather,
    migration,
    settings,
    setMigration,
    setCounters,
    setWeather,
    setSettings,
  } = props;

  const [modal, setModal] = React.useState<
    null | 'session' | 'weather' | 'copy' | 'settings' | 'date'
  >(null);

  function totalCounter(
    counters: SpeciesCounterType,
    migration: MigrationType,
  ): number {
    return Object.values(counters).reduce((total, species) => {
      return (
        total +
        Object.values(species[migration]).reduce((acc, value) => acc + value, 0)
      );
    }, 0);
  }

  function handleWeatherChange<T>(key: string, value: T) {
    setWeather({
      ...weather,
      [key]: value,
    });
  }

  function onClose() {
    setModal(null);
  }

  const totalAller: number = totalCounter(counters, MIGRATION.ALLER);
  const totalRetour: number = totalCounter(counters, MIGRATION.RETOUR);
  const total: number = totalAller + totalRetour;

  const actions = [
    {
      icon: Weather[weather.wind]?.icon,
      label: 'Vent',
      value: Weather[weather.wind]?.name,
      a11y: `Vent : ${Weather[weather.wind]?.name}. Modifier le type de vent`,
      action: () => setModal('weather'),
    },
    {
      icon: Weather[weather.rain]?.icon,
      label: 'Précipitations',
      value: Weather[weather.rain]?.name,
      a11y: `Précipitations : ${Weather[weather.rain]?.name}. Modifier le type de précitations`,
      action: () => setModal('weather'),
    },
    {
      icon: TbTemperatureCelsius,
      label: 'Temp.',
      value: weather.temperature,
      a11y: `Température : ${weather.temperature}°c. Modifier la température`,
      action: () => setModal('weather'),
    },
    {
      icon: GoCalendar,
      label: 'Date',
      value: readableDate(weather.date),
      a11y: `Date : ${readableDate(weather.date)}. Modifier la date`,
      action: () => setModal('date'),
    },
  ];

  return (
    <div
      className={`mt-0 relative p-6 mb-8 ${migration === MIGRATION.ALLER ? 'bg-gradient-to-r from-slate-500 to-slate-800' : 'bg-gradient-to-r from-gray-900 to-gray-500'}`}
    >
      <div className="max-w-screen-sm mx-auto">
        <div
          className="absolute -right-1 -top-2 text-gray-400 z-0 text-7xl opacity-25 uppercase"
          aria-hidden="true"
        >
          {settings.siteId ? `SB${settings.siteId}` : 'Comptage'}
        </div>
        <h2 className="text-slate-200 uppercase my-2">
          Sauvetage des batraciens
        </h2>
        <div className="flex place-content-between mb-6">
          <div className="basis-1/2 min-w-0 text-gray-400">
            <span className="text-sm font-normal uppercase">
              Nombre total d'observations
            </span>
            <div className="text-5xl font-semibold -mt-2 text-gray-50">
              {total}
            </div>
          </div>
          <HeaderAction onAction={setModal} />
        </div>

        <div className="flex justify-between">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              aria-label={action.a11y}
              aria-haspopup="dialog"
              className="flex flex-col text-center items-center gap-2 w-1/5 transition-transform motion-reduce:transition-none rounded-xl cursor-pointer hover:scale-110 motion-reduce:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-natagora/40"
              onClick={action.action}
            >
              <div className="bg-natagora/60 text-white p-4 rounded-full">
                <action.icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg text-gray-200">{action.value}</span>
                <span className="text-xs text-gray-400 -mt-1">
                  {action.label}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8">
          <Switcher
            migration={migration}
            totalAller={totalAller}
            totalRetour={totalRetour}
            setMigration={setMigration}
          />
        </div>
      </div>

      <div className="relative">
        {modal === 'session' && (
          <Modal
            isOpen={true}
            type="confirm"
            onClose={onClose}
            header={
              <>
                <div className="text-2xl pr-4">
                  <RiResetLeftLine size="24" />
                </div>
                <div>
                  <h3 className="flex-auto text-2xl mr-10 font-medium text-slate-900 uppercase">
                    Démarrer une nouvelle session ?
                  </h3>
                </div>
              </>
            }
          >
            <>
              <section className="container mx-auto overflow-y-auto max-h-[60vh] overscroll-contain">
                <div className="flex px-4">
                  <GoNumber size="64" className="inline-flex mb-6 basis-1/4" />
                  <p className="text-gray-500 basis-3/4">
                    N'oubliez pas de partager vos données avant de commencer une
                    nouvelle session. Voulez-vous continuer&nbsp;?{' '}
                    <strong>
                      Lancer une nouvelle session remettra l'ensemble des
                      compteurs à 0.
                    </strong>
                  </p>
                </div>
              </section>

              <div className="pt-6 flex items-center justify-end gap-x-4 mb-8 md:mb-0">
                <button
                  type="button"
                  className="px-6 py-2 font-semibold rounded-md bg-natagora text-white hover:bg-natagora/90 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
                  onClick={() => {
                    setCounters(defaultSpeciesCounter);
                    setWeather(defaultWeather);
                    onClose();
                  }}
                >
                  Oui, une nouvelle session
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
          </Modal>
        )}

        {modal === 'copy' && (
          <ModalClipboard
            counters={counters}
            weather={weather}
            totalAller={totalAller}
            totalRetour={totalRetour}
            onClose={onClose}
          />
        )}

        {modal === 'settings' && (
          <Modal
            isOpen={true}
            onClose={onClose}
            header={
              <>
                <div className="text-2xl pr-4">
                  <GoGear size="24" />
                </div>
                <div>
                  <h3 className="flex-auto text-2xl mr-10 font-medium text-slate-900 uppercase">
                    Paramètres
                  </h3>
                </div>
              </>
            }
          >
            <ModalSettings
              settings={settings}
              onChange={(value) => setSettings(value)}
              onClose={onClose}
            />
          </Modal>
        )}

        {modal === 'date' && (
          <Modal
            isOpen={true}
            onClose={onClose}
            header={
              <>
                <div className="text-2xl pr-4">
                  <GoCalendar size="24" />
                </div>
                <div>
                  <h3 className="flex-auto text-2xl mr-10 font-medium text-slate-900 uppercase">
                    Date
                  </h3>
                </div>
              </>
            }
          >
            <ModalDate
              date={weather.date}
              onChange={(value) => handleWeatherChange('date', value)}
              onClose={onClose}
            />
          </Modal>
        )}

        {modal === 'weather' && (
          <Modal
            isOpen={true}
            onClose={onClose}
            header={
              <>
                <div className="text-2xl pr-4">
                  <TiWeatherShower size="24" />
                </div>
                <div>
                  <h3 className="flex-auto text-2xl mr-10 font-medium text-slate-900 uppercase">
                    Météo
                  </h3>
                </div>
              </>
            }
          >
            <div className="px-2 mb-8 md:mb-0">
              <h4 className="text-lg font-medium text-slate-900 uppercase">
                Température
              </h4>

              <TemperaturePicker
                temperature={weather.temperature}
                onChange={(value) => handleWeatherChange('temperature', value)}
              />

              <h4 className="text-lg font-medium text-slate-900 uppercase">
                Type de précipitations
              </h4>

              <WeatherPicker
                label="Type de précipitations"
                value={weather.rain as string}
                onChange={(value) => handleWeatherChange('rain', value)}
                opts={Object.keys(Rain)}
              />

              <h4 className="text-lg font-medium text-slate-900 uppercase mt-8">
                Vent
              </h4>

              <WeatherPicker
                label="Vent"
                value={weather.wind as string}
                onChange={(value) => handleWeatherChange('wind', value)}
                opts={Object.keys(Wind)}
              />
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};

export default ObsHeader;
