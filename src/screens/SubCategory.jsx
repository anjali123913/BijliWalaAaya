import { Link } from "react-router-dom";

export default function SubCategory() {
  const subCats = ["Fan Repair", "Light Installation", "Switch Repair"];

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Sub Categories</h1>
      {subCats.map((item, i) => (
        <Link
          key={i}
          to="/child-category"
          className="block border p-3 rounded-lg mb-2 bg-white shadow"
        >
          {item}
        </Link>
      ))}
    </div>
  );
}
