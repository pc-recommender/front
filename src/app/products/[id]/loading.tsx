export default function ProductDetailLoading() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold">제품 상세 불러오는 중...</h1>
      <div className="mt-8 h-32 animate-pulse rounded-xl bg-white/70" />
      <div className="mt-5 h-40 animate-pulse rounded-xl bg-white/70" />
      <div className="mt-5 h-24 animate-pulse rounded-xl bg-white/70" />
    </main>
  );
}
