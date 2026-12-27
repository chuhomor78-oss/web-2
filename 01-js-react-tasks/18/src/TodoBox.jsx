import axios from 'axios';
import React from 'react';
import update from 'immutability-helper';
import Item from './Item.jsx';
import routes from './routes.js';

export default class TodoBox extends React.Component {
  state = { tasks: [], text: '' };
  async componentDidMount() {
    const { data } = await axios.get(routes.tasksPath());
    this.setState(({ tasks }) => ({ tasks: [...tasks, ...data] }));
  }
  add = async (e) => {
    e.preventDefault();
    const { text } = this.state;
    const { data } = await axios.post(routes.tasksPath(), { text });
    this.setState(({ tasks }) => ({
      tasks: update(tasks, { $unshift: [data] }),
      text: '',
    }));
  };
  toggle = async (task) => {
    const path =
      task.state === 'active' ? routes.finishTaskPath : routes.activateTaskPath;
    const { data } = await axios.patch(path(task.id));
    this.setState(({ tasks }) => {
      const index = tasks.findIndex((t) => t.id === task.id);
      return { tasks: update(tasks, { [index]: { $merge: data } }) };
    });
  };
  renderGroup = (state) => {
    const items = this.state.tasks.filter((t) => t.state === state);
    if (!items.length) return null;
    return (
      <div className={'todo-' + state + '-tasks'}>
        {items.map((task) => (
          <Item key={task.id} task={task} onToggle={this.toggle} />
        ))}
      </div>
    );
  };
  render() {
    return (
      <div>
        <div className="mb-3">
          <form className="todo-form mx-3" onSubmit={this.add}>
            <div className="d-flex col-md-3">
              <input
                type="text"
                required
                className="form-control me-3"
                placeholder="I am going..."
                value={this.state.text}
                onChange={(e) => this.setState({ text: e.target.value })}
              />
              <button type="submit" className="btn btn-primary">
                add
              </button>
            </div>
          </form>
        </div>
        {this.renderGroup('active')}
        {this.renderGroup('finished')}
      </div>
    );
  }
}
