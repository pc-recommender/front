import Link from 'next/link';
import { Metadata } from 'next';
import { fetchRecommend, Preference, UseCase } from '@/lib/api';

export const revalidate = 60;
export const dynamic = 'force-dynamic';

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
  }).catch(() => null);

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold">추천 결과</h1>
      {data ? (
        <p className="mt-2 text-slate-700">
          입력: {data.input.use} / {data.input.budget}만원 / {data.input.preference}
        </p>
      ) : null}

      {!data ? (
        <div className="mt-8 rounded-xl bg-white/70 p-6 text-slate-700 shadow-sm">
          추천 데이터를 가져오지 못했습니다. 잠시 후 다시 시도해주세요.
        </div>
      ) : data.results.length === 0 ? (
        <div className="mt-8 rounded-xl bg-white/70 p-6 text-slate-700 shadow-sm">
          예산 조건에 맞는 제품이 없습니다. 예산을 높이거나 용도를 변경해보세요.
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {data.results.map((item) => (
            <li key={item.id} className="rounded-xl bg-white/80 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg font-semibold">{item.name}</p>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">점수 {item.score}</span>
              </div>
              <p className="mt-2 text-slate-700">{item.reason}</p>
              <p className="mt-2 text-xs text-slate-500">
                CPU {item.breakdown.cpu} / GPU {item.breakdown.gpu} / RAM {item.breakdown.ram} / Storage{' '}
                {item.breakdown.storage} / Bonus {item.breakdown.preferenceBonus}
              </p>
              <Link className="mt-3 inline-block text-sm font-medium text-teal-700" href={`/products/${item.id}`}>
                상세 보기
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
