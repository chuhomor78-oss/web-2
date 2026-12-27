import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Factorial = ({ number }) => {
  let result = 1;
  for (let i = 2; i <= number; i += 1) result *= i;
  return (
    <p>
      Factorial of {number} is {result}
    </p>
  );
};
const Controls = ({ onSelect }) => {
  const { t, i18n } = useTranslation();
  return (
    <>
      <div className="btn-group mb-3">
        {['en', 'ru'].map((lang) => (
          <button
            key={lang}
            data-testid={lang}
            type="button"
            className={
              i18n.language === lang
                ? 'btn btn-primary'
                : 'btn btn-outline-primary'
            }
            onClick={() => i18n.changeLanguage(lang)}
          >
            {t('languages.' + lang)}
          </button>
        ))}
      </div>
      <br />
      <div className="btn-group mb-3">
        {[1, 5, 10, 20].map((n) => (
          <button
            key={n}
            type="button"
            className="btn btn-outline-primary"
            onClick={() => onSelect(n)}
          >
            {t('factorial')} {n}
          </button>
        ))}
      </div>
    </>
  );
};
const App = () => {
  const [number, setNumber] = useState(0);
  return (
    <div className="App">
      <Controls onSelect={setNumber} />
      <Factorial number={number} />
    </div>
  );
};

export default App;
