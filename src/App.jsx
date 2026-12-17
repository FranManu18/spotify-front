import { useEffect, useState } from "react";
import { getArtistas } from "./services/api";
import ArtistaList from "./components/ArtistaList";

function App() {
  const [artistas, setArtistas] = useState([]);

  useEffect(() => {
    getArtistas().then(setArtistas);
  }, []);

  return (
    <div>
      <h1>Artistas</h1>
      <ArtistaList artistas={artistas} />
    </div>
  );
}

export default App;