import InfiniteList from "./components/InfiniteList";
import PlaceCard from "./components/PlaceCard";
import places from "./lib/data/data.json";

export default function TripList() {
  console.log(places);
  return (
    <div className="max-w-[1200px] mx-auto my-6">
        <InfiniteList data={places} />
        {/* {places.map((item) => (
          <PlaceCard key={item.id} place={item} />
        ))} */}
    </div>
  );
}
