import axios from 'axios';
import React from 'react';

export default class Autocomplete extends React.Component {
  state = { countries: [] };
  request = 0;
  search = async (e) => {
    const term = e.target.value;
    const current = ++this.request;
    if (!term) {
      this.setState({ countries: [] });
      return;
    }
    try {
      const { data } = await axios.get('/countries', { params: { term } });
      if (current === this.request) this.setState({ countries: data });
    } catch {
      if (current === this.request) this.setState({ countries: [] });
    }
  };
  render() {
    const { countries } = this.state;
    return (
      <div>
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Country"
            onChange={this.search}
          />
        </form>
        {countries.length > 0 && (
          <ul>
            {countries.map((country) => (
              <li key={country}>{country}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}
