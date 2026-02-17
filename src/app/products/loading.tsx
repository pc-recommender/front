export default function ProductsLoading() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold">제품 목록 불러오는 중...</h1>
      <div className="mt-8 grid gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-xl bg-white/70" />
        ))}
      </div>
    </main>
  );
}
