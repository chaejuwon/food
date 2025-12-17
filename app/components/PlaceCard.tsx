import Link from "next/link";

export interface place {
  id: string;
  name: string;
  category: string;
  region: string;
  rating: number;
  images: string;
}

interface placeProps {
  place: place;
}

export default function PlaceCard({ place }: placeProps) {
  return (
    <div className="overflow-hidden transition bg-white shadow-md cursor-pointer rounded-xl hover:shadow-lg">
      <div className="relative w-full h-40 overflow-hidden">
        <Link href={`/places/${place.id}`}>
          <img
            src={place.images}
            alt={place.name}
            className="block object-cover object-center w-full h-full"
          />
        </Link>
      </div>
      <div className="p-3 space-y-1">
        <h3 className="text-sm font-semibold">{place.name}</h3>

        <p className="text-xs text-gray-500">
          {place.region} · {place.category}
        </p>

        <p className="text-xs font-medium text-yellow-600">⭐ {place.rating}</p>
      </div>
    </div>
  );
}
