import React, { useContext } from 'react';

import ThemeContext from './contexts';

const Home = () => {
  const {
    theme: { className },
  } = useContext(ThemeContext);

  return <article className={className}>Текст для вкладки Home</article>;
};

export default Home;
