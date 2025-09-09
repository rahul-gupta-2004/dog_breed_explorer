import { useEffect, useState } from "react";
import Cards from "./components/Cards";
import fetchDogBreeds from "./components/api";

function App() {
  const [breeds, setBreeds] = useState([]);

  useEffect(() => {
    async function getBreeds() {
      const data = await fetchDogBreeds();
      setBreeds(data);
    }
    getBreeds();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white-600 text-center py-4">
        Dog Breed Explorer
      </h1>
      {breeds.map((breed) => (
        <Cards
          key={breed.id}
          name={breed.attributes.name}
          description={breed.attributes.description}
          lifespan={breed.attributes.life.max - breed.attributes.life.min}
          min_weight = {breed.attributes.male_weight.min}
          max_weight={breed.attributes.male_weight.max}
          hypoallergenic={breed.attributes.hypoallergenic ? "true" : "false"}
        />
      ))}
    </div>
  );
}

export default App;
