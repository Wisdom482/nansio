const fakeMovies = [
  { id: "1", title: "The Silent Empire", description: "A political thriller set in East Africa." },
  { id: "2", title: "Astral Contract", description: "A supernatural battle beyond the physical world." },
  { id: "3", title: "Dodoma Protocol", description: "A secret experiment gone wrong." },
];

export default function TitlePage({
  params,
}: {
  params: { id: string };
}) {
  console.log("PARAM ID:", params.id); // debugging

  const movie = fakeMovies.find((m) => m.id === params.id);

  if (!movie) {
    return (
      <main className="min-h-screen bg-black text-white pt-16 px-6">
        <h1 className="text-3xl font-bold">Not Found</h1>
        <p>{params.id}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white pt-16 px-6">
      <h1 className="text-4xl font-bold">{movie.title}</h1>
      <p className="mt-4 text-white/70">{movie.description}</p>
    </main>
  );
}