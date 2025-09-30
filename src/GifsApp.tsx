import { mockGifs } from "./gifs.mock";

export const GifsApp = () => {
  return (
    <>
      {/* Header */}
      <div className="content-center">
        <h1 style={{ color: "#F54927" }}>Explora GIFs</h1>
        <p>Ríe, sorpréndete y comparte en segundos</p>
      </div>
      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Escribe algo para buscar GIFs..."
          style={{ borderRadius: 20 }}
        />
        <button style={{ borderRadius: 20, backgroundColor: "blue" }}>
          Buscar
        </button>
      </div>

      {/* Busquedas previas */}
      <div className="previous-searches">
        <h2>Búsquedas recientes</h2>
        <ul className="previous-searches-list">
          <li>Goku</li>
          <li>Saitana</li>
          <li>Elden Ring</li>
        </ul>
      </div>

      <div className="gifs-container">
        {mockGifs.map((gif) => (
          <div key={gif.id} className="gif-card">
            <img src={gif.url} alt={gif.title} />
            <h3>{gif.title}</h3>
            <p>
              {gif.width}x{gif.height}(1.5MB)
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
