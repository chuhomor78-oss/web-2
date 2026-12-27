import cn from 'classnames';
import React, { useState } from 'react';

const BtnGroup = () => {
  const [active, setActive] = useState(null);
  return (
    <div className="btn-group" role="group">
      {['Left', 'Right'].map((label) => (
        <button
          key={label}
          type="button"
          className={cn('btn btn-secondary', label.toLowerCase(), {
            active: active === label,
          })}
          onClick={() => setActive(label)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default BtnGroup;
