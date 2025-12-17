"use client";

import { useEffect, useRef, useState } from "react";
import PlaceCard from "./PlaceCard";

type Place = {
  id: string;
  name: string;
  // 네가 쓰는 필드들 그대로
  category: string;
  region: string;
  rating: number;
  images: string;
};

const PAGE_SIZE = 20;

export default function InfiniteList({ data }: { data: Place[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + PAGE_SIZE, data.length)
          );
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [data.length]);

  return (
    <>
      <ul className="grid grid-cols-5 gap-4">
        {data.slice(0, visibleCount).map((place) => (
          <li key={place.id}>
            {/* 기존 카드 컴포넌트 */}
            <PlaceCard place={place} />
          </li>
        ))}
      </ul>

      {/* 트리거 */}
      {visibleCount < data.length && (
        <div
          ref={loaderRef}
          className="h-12"
        >
          불러오는 중…
        </div>
      )}
    </>
  );
}
