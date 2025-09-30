import type { FC } from "react";

interface PreviousSearchesProp {
  searches: string[];
}

export const PreviousSearches: FC<PreviousSearchesProp> = ({ searches }) => {
  return (
    <div className="previous-searches">
      <h2>Búsquedas recientes</h2>
      <ul className="previous-searches-list">
        {searches.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ul>
    </div>
  );
};
