import { useState } from "react";


const products = [
  { id: 1, name: "White Cotton Tank Top", color: "white", material: "cotton", image: "https://via.placeholder.com/150", price: "$20" },
  { id: 2, name: "Black Polyester Tank Top", color: "black", material: "polyester", image: "https://via.placeholder.com/150", price: "$18" },
  { id: 3, name: "White Silk Blouse", color: "white", material: "silk", image: "https://via.placeholder.com/150", price: "$45" }
];


export default function App() {
  const [query, setQuery] = useState("");
  const [color, setColor] = useState("");
  const [material, setMaterial] = useState("");


  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) &&
    (color ? p.color === color : true) &&
    (material ? p.material === material : true)
  );


  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Clothing Finder</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="border p-2 flex-1"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="border p-2" onChange={(e) => setColor(e.target.value)}>
          <option value="">Any Color</option>
          <option value="white">White</option>
          <option value="black">Black</option>
        </select>
        <select className="border p-2" onChange={(e) => setMaterial(e.target.value)}>
          <option value="">Any Material</option>
          <option value="cotton">Cotton</option>
          <option value="polyester">Polyester</option>
          <option value="silk">Silk</option>
        </select>
      </div>


      <div className="grid grid-cols-2 gap-4">
        {filtered.map(item => (
          <div key={item.id} className="border rounded-lg p-2 shadow">
            <img src={item.image} alt={item.name} className="w-full h-40 object-cover mb-2 rounded" />
            <h2 className="font-semibold">{item.name}</h2>
            <p>{item.price}</p>
          </div>
        ))}
        {filtered.length === 0 && <p>No results found.</p>}
      </div>
    </div>
  );
}