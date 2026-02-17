import { RecommendForm } from '@/components/recommend-form';

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">PC Recommender</h1>
      <p className="mt-3 text-lg text-slate-700">예산과 용도에 맞는 PC를 점수 기반으로 추천합니다.</p>
      <RecommendForm />
    </main>
  );
}
