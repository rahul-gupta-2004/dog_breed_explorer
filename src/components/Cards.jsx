export default function Cards({ name, description, lifespan, min_weight, max_weight, hypoallergenic }) {
  return (
    <div className="p-6 rounded-lg shadow-sm flex items-center border border-gray-300 p-4 m-4">
      <div>
        <h3 className="text-xl font-medium text-white-600 py-2">{name}</h3>
        <p className="text-sm font-semibold text-white-800 py-2">Description: {description}</p>
        <p className="text-sm font-semibold text-white-800 py-2">Lifespan: {lifespan} years</p>
        <p className="text-sm font-semibold text-white-800 py-2">Weight Range: {min_weight} kg - {max_weight} kg</p>
        <p className="text-sm font-semibold text-white-800 py-2">Hypoallergenic Status: {hypoallergenic}</p>
      </div>
    </div>
  );
}
