import { useState } from "react";
import { mockGifs } from "./gifs.mock";
import { GifList } from "./gifs/components/GifList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";

export const GifsApp = () => {
  const [previousTerms, setPreviousTerms] = useState(["dragon ball z"]);

  const handleTermClicked = (term: string) => {
    console.log({ term });
  };

  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Explora GIFs"
        description="Ríe, sorpréndete y comparte en segundos"
      />
      {/* Search */}
      <SearchBar
        placeholder="Escribe algo para buscar GIFs..."
        textbutton="Buscar"
      />
      {/* Busquedas previas */}

      <PreviousSearches
        searches={previousTerms}
        onLabelClick={handleTermClicked}
      />

      {/* GIFs */}
      <GifList gifs={mockGifs} />
    </>
  );
};
