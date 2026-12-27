import React from 'react';
import { ButtonGroup, ToggleButton } from 'react-bootstrap';

import ThemeContext from './contexts';

class ThemeSwitcher extends React.Component {
  static contextType = ThemeContext;
  render() {
    const { themes, theme, setTheme } = this.context;
    return (
      <ButtonGroup className="mt-2">
        {themes.map((item) => (
          <ToggleButton
            key={item.id}
            id={'theme-' + item.id}
            type="radio"
            name="theme"
            value={item.name}
            checked={item.id === theme.id}
            onChange={() => setTheme(item)}
          >
            {item.name}
          </ToggleButton>
        ))}
      </ButtonGroup>
    );
  }
}

export default ThemeSwitcher;
