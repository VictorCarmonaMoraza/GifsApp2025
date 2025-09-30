import { mockGifs } from "./gifs.mock";
import { GifList } from "./gifs/components/GifList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";

export const GifsApp = () => {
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

      <PreviousSearches searches={["Goku", "Dragon Ball Z"]} />

      {/* GIFs */}
      <GifList gifs={mockGifs} />
    </>
  );
};
