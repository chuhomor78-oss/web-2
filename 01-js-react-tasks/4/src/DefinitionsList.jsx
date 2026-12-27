import React from 'react';

export default function DefinitionsList({ data = [] }) {
  if (!data.length) return null;
  return (
    <dl>
      {data.map(({ dt, dd, id }) => (
        <React.Fragment key={id}>
          <dt>{dt}</dt>
          <dd>{dd}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
