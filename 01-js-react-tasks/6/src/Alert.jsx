import cn from 'classnames';
import React from 'react';

export default function Alert({ type, text }) {
  return (
    <div className={cn('alert', 'alert-' + type)} role="alert">
      {text}
    </div>
  );
}
