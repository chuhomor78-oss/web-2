import cn from 'classnames';
import React from 'react';

export default class BtnGroup extends React.Component {
  state = { active: null };
  render() {
    return (
      <div className="btn-group" role="group">
        {['Left', 'Right'].map((label) => (
          <button
            key={label}
            type="button"
            className={cn('btn btn-secondary', label.toLowerCase(), {
              active: this.state.active === label,
            })}
            onClick={() => this.setState({ active: label })}
          >
            {label}
          </button>
        ))}
      </div>
    );
  }
}
