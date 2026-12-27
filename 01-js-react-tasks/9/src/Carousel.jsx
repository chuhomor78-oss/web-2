import React from 'react';
import cn from 'classnames';

export default class Carousel extends React.Component {
  state = { index: 0 };
  move = (delta) => {
    const size = this.props.images.length;
    if (size)
      this.setState(({ index }) => ({ index: (index + delta + size) % size }));
  };
  render() {
    return (
      <div id="carousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {this.props.images.map((src, i) => (
            <div
              key={i}
              className={cn('carousel-item', {
                active: this.state.index === i,
              })}
            >
              <img alt="" className="d-block w-100" src={src} />
            </div>
          ))}
        </div>
        {['prev', 'next'].map((dir) => (
          <button
            key={dir}
            className={'carousel-control-' + dir}
            data-bs-target="#carousel"
            type="button"
            data-bs-slide={dir}
            onClick={() => this.move(dir === 'prev' ? -1 : 1)}
          >
            <span
              className={'carousel-control-' + dir + '-icon'}
              aria-hidden="true"
            />
            <span className="visually-hidden">
              {dir === 'prev' ? 'Previous' : 'Next'}
            </span>
          </button>
        ))}
      </div>
    );
  }
}
