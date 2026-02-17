import Link from 'next/link';
import { RecommendForm } from '@/components/recommend-form';

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">PC Recommender</h1>
      <p className="mt-3 text-lg text-slate-700">예산과 용도에 맞는 PC를 점수 기반으로 추천합니다.</p>
      <div className="mt-4 flex gap-3 text-sm">
        <Link className="rounded-full border border-slate-300 px-3 py-1.5" href="/products">
          제품 목록 보기
        </Link>
      </div>
      <RecommendForm />
    </main>
  );
}
