import React, { useContext } from 'react';

import ThemeContext from './contexts';

const Profile = () => {
  const {
    theme: { className },
  } = useContext(ThemeContext);

  return <article className={className}>Текст для вкладки Profile</article>;
};

export default Profile;
