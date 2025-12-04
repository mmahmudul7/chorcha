import useSWR from "swr";
import {fetcher} from "../hooks/useFetcher";
import {Link} from "react-router-dom";

export default function Products() {
  const {data} = useSWR("/api/products", fetcher);

  if (!data) return <p className="p-6">Loading...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {data.products.map((p) => (
        <Link key={p.id} to={`/products/${p.id}`}>
          <div className="border rounded p-4 hover:shadow cursor-pointer">
            <img src={p.image} alt="" className="w-full h-40 object-cover" />
            <h3 className="font-semibold mt-2">{p.name}</h3>
            <p className="text-gray-600">${p.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
