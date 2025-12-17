import rawDetail from "../../lib/data/detail.json";
import InfoCard from "./InfoCard";
import KaKaoMap from "./KaKaoMap";
import OpeningHours from "./TimeCard";

type PlaceDetailData = {
  images: string;
  phone: string;
  name: string;
  openingHours: {
    today: string;
    holiday: string;
  };
  priceRange: string;
  mainMenus: string[];
  mapLinks: {
    kakao: string;
  };
  lat: number;
  lng: number;
  tags: string[];
  description: string;
  category: string;
  region: string;
  rating: number;
};

const detail = rawDetail as Record<string, PlaceDetailData>;

export default function PlaceDetail({ id }: {id: string}) {
    const place: PlaceDetailData | undefined =  detail[id];
    return (
     <div className="flex justify-center min-h-screen p-6 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="w-full max-w-3xl space-y-8">

        {/* 이미지 카드 */}
        <div className="rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] bg-white">
          <img
            src={place.images}
            alt={place.name}
            className="object-cover w-full h-80"
          />
        </div>

        {/* 정보 카드 */}
        <div className="rounded-3xl p-8 bg-white/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-white/40 space-y-6">
          <h1 className="text-3xl tracking-tight text-gray-900">
            {place.name}
          </h1>
          
          <OpeningHours today={place.openingHours.today} holiday={place.openingHours.holiday} />

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
            <InfoCard label="카테고리" value={place.category} />
            <InfoCard label="지역" value={place.region} />
            <InfoCard label="평점" value={`⭐ ${place.rating}`} />
            <InfoCard label="설명" value={place.description} />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {place.tags.map(tag => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full text-sm bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] text-gray-700 border border-gray-100"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* 지도 */}
        <KaKaoMap lat={place.lat} lng={place.lng} name={place.name} category={place.category} rating={place.rating} kakao={place.mapLinks.kakao} />
      </div>
    </div>
  );
}