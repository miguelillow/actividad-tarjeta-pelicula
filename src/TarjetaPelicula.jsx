function TarjetaPelicula({ titulo, año, genero, calificacion, disponible }) {
  return (
    <div className="tarjeta">
      <h2>{titulo}</h2>

      <p><strong>Año:</strong> {año}</p>
      <p><strong>Género:</strong> {genero}</p>
      <p><strong>Calificación:</strong> ⭐ {calificacion}</p>
      <p>
        <strong>Disponible:</strong> {disponible ? "Sí" : "No"}
      </p>

    </div>
  );
}

export default TarjetaPelicula;