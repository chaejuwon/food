import PlaceDetail from "./PlaceDetail";

export default async function Pages({ params }: { params: { id: string } }) {
  const { id } = await params;
 return (
    <PlaceDetail id={id} />
  );
}