import { Metadata } from 'next';
import { fetchRecommend, Preference, UseCase } from '@/lib/api';

export const revalidate = 60;

type Params = {
  use: string;
  budget: string;
};

type SearchParams = {
  preference?: Preference;
  limit?: string;
};

const routeToUse: Record<string, UseCase> = {
  developer: 'dev',
  gaming: 'gaming',
  editing: 'editing',
  office: 'office',
};

const useToKorean: Record<string, string> = {
  developer: '개발용',
  gaming: '게이밍',
  editing: '편집용',
  office: '사무용',
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const budget = Number(params.budget);
  const useLabel = useToKorean[params.use] ?? '맞춤';

  return {
    title: `${budget}만원 ${useLabel} PC 추천`,
    description: `예산 ${budget}만원 기준 ${useLabel} PC 추천 목록`,
  };
}

export default async function RecommendPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const budget = Number(params.budget);
  const use = routeToUse[params.use] ?? 'dev';
  const preference = searchParams.preference ?? 'balanced';
  const limit = Number(searchParams.limit ?? '5');

  const data = await fetchRecommend({
    use,
    budget,
    preference,
    limit: Number.isNaN(limit) ? 5 : Math.min(Math.max(limit, 1), 5),
  });

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold">추천 결과</h1>
      <p className="mt-2 text-slate-700">
        입력: {data.input.use} / {data.input.budget}만원 / {data.input.preference}
      </p>

      <ul className="mt-8 grid gap-4">
        {data.results.map((item) => (
          <li key={item.id} className="rounded-xl bg-white/80 p-5 shadow-sm">
            <p className="text-lg font-semibold">{item.name}</p>
            <p className="mt-1 text-sm text-slate-600">점수: {item.score}</p>
            <p className="mt-2 text-slate-700">{item.reason}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
