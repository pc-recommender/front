'use client';

export default function ProductDetailError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold">제품 상세 정보를 불러오지 못했습니다.</h1>
      <p className="mt-2 text-slate-700">{error.message}</p>
      <button className="mt-5 rounded-lg bg-accent px-4 py-2 text-white" onClick={reset}>
        다시 시도
      </button>
    </main>
  );
}
