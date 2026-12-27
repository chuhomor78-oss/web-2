import React from 'react';
import cn from 'classnames';

export default class Collapse extends React.Component {
  state = { opened: this.props.opened ?? true };
  toggle = (e) => {
    e.preventDefault();
    this.setState(({ opened }) => ({ opened: !opened }));
  };
  render() {
    const { opened } = this.state;
    return (
      <div>
        <p>
          <a
            className="btn btn-primary"
            data-bs-toggle="collapse"
            href="#"
            role="button"
            aria-expanded={opened}
            onClick={this.toggle}
          >
            Link with href
          </a>
        </p>
        <div className={cn('collapse', { show: opened })}>
          <div className="card card-body">{this.props.text}</div>
        </div>
      </div>
    );
  }
}
