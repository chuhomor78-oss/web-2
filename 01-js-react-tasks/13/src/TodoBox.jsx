import { uniqueId } from 'lodash';
import React from 'react';
import Item from './Item.jsx';

export default class TodoBox extends React.Component {
  state = { text: '', tasks: [] };
  add = (e) => {
    e.preventDefault();
    const task = { id: uniqueId(), text: this.state.text };
    this.setState(({ tasks }) => ({ tasks: [task, ...tasks], text: '' }));
  };
  remove = (id) =>
    this.setState(({ tasks }) => ({
      tasks: tasks.filter((task) => task.id !== id),
    }));
  render() {
    const { text, tasks } = this.state;
    return (
      <div>
        <div className="mb-3">
          <form className="d-flex" onSubmit={this.add}>
            <div className="me-3">
              <input
                type="text"
                value={text}
                onChange={(e) => this.setState({ text: e.target.value })}
                required
                className="form-control"
                placeholder="I am going..."
              />
            </div>
            <button type="submit" className="btn btn-primary">
              add
            </button>
          </form>
        </div>
        {tasks.map((task) => (
          <Item key={task.id} task={task} onRemove={this.remove} />
        ))}
      </div>
    );
  }
}
