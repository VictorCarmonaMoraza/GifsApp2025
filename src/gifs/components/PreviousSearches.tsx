import type { FC } from "react";

interface PreviousSearchesProp {
  searches: string[];
  onLabelClick: (term: string) => void;
}

export const PreviousSearches: FC<PreviousSearchesProp> = ({
  searches,
  onLabelClick,
}) => {
  return (
    <div className="previous-searches">
      <h2>Búsquedas recientes</h2>
      <ul className="previous-searches-list">
        {searches.map((term) => (
          <li key={term} onClick={() => onLabelClick(term)}>
            {term}
          </li>
        ))}
      </ul>
    </div>
  );
};
