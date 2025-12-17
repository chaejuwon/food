"use client"

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    kakao: any;
  }
}

interface KakaoMapProps {
  lat: number;
  lng: number;
  name?: string;
  category: string;
  rating: number;
  kakao: string;
}

export default function KaKaoMap({ lat, lng, name, category, rating, kakao }: KakaoMapProps) {
    console.log(lat, lng, name);
    // 카카오맵
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const loadMap = () => {
      const options = {
        center: new window.kakao.maps.LatLng(lat, lng),
        level: 3,
      };

      const map = new window.kakao.maps.Map(mapRef.current, options);

      const marker = new window.kakao.maps.Marker({
        position: options.center,
      });

      marker.setMap(map);

      if (name) {
        const info = new window.kakao.maps.InfoWindow({
          content: `
            <div style="padding:8px;font-size:12px;">
            <a href="${kakao}" target="_blank"><strong>${name}</strong></a><br/>
            <span>⭐ ${rating} | ${category}</span>
            
            </div>
          `,
        });
        info.open(map, marker);
      }
    };

    if (window.kakao && window.kakao.maps) {
      loadMap();
    } else {
      const script = document.createElement("script");
      script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_MAP_KEY}&autoload=false`;
      script.async = true;
      script.onload = () => {
        window.kakao.maps.load(loadMap);
      };
      document.head.appendChild(script);
    }
  }, [lat, lng, name]);
  return (
    <div
        ref={mapRef}
        className="w-full h-64 rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
    />
  )
}