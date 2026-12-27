import get from 'lodash/get';
import uniqueId from 'lodash/uniqueId';
import React from 'react';

export default class Component extends React.Component {
  state = { log: [] };
  add = (delta) => {
    const id = uniqueId();
    this.setState(({ log }) => ({
      log: [{ id, value: get(log, '0.value', 0) + delta }, ...log],
    }));
  };
  remove = (id) =>
    this.setState(({ log }) => ({
      log: log.filter((entry) => entry.id !== id),
    }));
  render() {
    const { log } = this.state;
    return (
      <div>
        <div className="btn-group font-monospace" role="group">
          <button
            type="button"
            className="btn btn-outline-success"
            onClick={() => this.add(1)}
          >
            +
          </button>
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={() => this.add(-1)}
          >
            -
          </button>
        </div>
        {log.length > 0 && (
          <div className="list-group">
            {log.map(({ id, value }) => (
              <button
                key={id}
                type="button"
                className="list-group-item list-group-item-action"
                onClick={() => this.remove(id)}
              >
                {value}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
}
