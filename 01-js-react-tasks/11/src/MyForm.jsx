import React from 'react';

export default class MyForm extends React.Component {
  state = {
    submitted: false,
    values: {
      email: '',
      password: '',
      address: '',
      city: '',
      country: '',
      acceptRules: false,
    },
  };
  change = ({ target }) => {
    const { name, type, value, checked } = target;
    this.setState(({ values }) => ({
      values: { ...values, [name]: type === 'checkbox' ? checked : value },
    }));
  };
  submit = (e) => {
    e.preventDefault();
    this.setState({ submitted: true });
  };
  render() {
    const { values, submitted } = this.state;
    if (submitted)
      return (
        <div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => this.setState({ submitted: false })}
          >
            Back
          </button>
          <table className="table">
            <tbody>
              {Object.keys(values)
                .sort()
                .map((key) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{String(values[key])}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      );
    const field = (name) => ({
      name,
      id: name,
      className: 'form-control',
      value: values[name],
      onChange: this.change,
    });
    return (
      <form name="myForm" onSubmit={this.submit}>
        {['email', 'password', 'address', 'city', 'country'].map((name) => {
          const label = name[0].toUpperCase() + name.slice(1);
          let input;
          if (name === 'address')
            input = (
              <textarea
                type="text"
                {...field(name)}
                placeholder="1234 Main St"
              />
            );
          else if (name === 'country')
            input = (
              <select {...field(name)}>
                <option value="">Choose</option>
                <option value="argentina">Argentina</option>
                <option value="russia">Russia</option>
                <option value="china">China</option>
              </select>
            );
          else
            input = (
              <input
                type={name === 'city' ? 'text' : name}
                {...field(name)}
                placeholder={name === 'city' ? undefined : label}
              />
            );
          return (
            <div key={name} className="col-md-6 mb-3">
              <label htmlFor={name} className="col-form-label">
                {label}
              </label>
              {input}
            </div>
          );
        })}
        <div className="col-md-6 mb-3">
          <div className="form-check">
            <label className="form-check-label" htmlFor="rules">
              <input
                id="rules"
                type="checkbox"
                name="acceptRules"
                className="form-check-input"
                checked={values.acceptRules}
                onChange={this.change}
              />
              Accept Rules
            </label>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Sign in
        </button>
      </form>
    );
  }
}
