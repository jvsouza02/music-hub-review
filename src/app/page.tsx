export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">
        MusicHubReview
      </h1>

      <p className="text-zinc-400 mt-4">
        Sua plataforma de avaliações musicais
      </p>
      <p className="text-sm">Texto pequeno</p>
      <section className="border rounded-md p-4 mt-4">
        <button className="bg-red-500 rounded-sm p-2">Botão vermelho</button>
      </section>
    </main>
  );
}