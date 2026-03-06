import TarjetaPelicula from "./TarjetaPelicula";

function App() {
  return (
    <div className="contenedor">
      <h1>🎬 Catálogo de Películas</h1>

      <TarjetaPelicula
        titulo="Avengers: Endgame"
        año="2019"
        genero="Acción"
        calificacion="9"
        disponible={true}
      />

      <TarjetaPelicula
        titulo="Titanic"
        año="1997"
        genero="Romance"
        calificacion="8"
        disponible={false}
      />

      <TarjetaPelicula
        titulo="Jurassic Park"
        año="1993"
        genero="Aventura"
        calificacion="8.5"
        disponible={true}
      />

    </div>
  );
}

export default App;