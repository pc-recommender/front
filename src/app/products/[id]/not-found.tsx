import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold">제품을 찾을 수 없습니다.</h1>
      <p className="mt-2 text-slate-700">요청한 제품 ID가 존재하지 않거나 삭제되었습니다.</p>
      <Link className="mt-5 inline-block rounded-lg bg-accent px-4 py-2 text-white" href="/products">
        제품 목록으로 이동
      </Link>
    </main>
  );
}
