import Link from 'next/link';
import { Metadata } from 'next';
import { fetchProducts } from '@/lib/api';

export const revalidate = 60;
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'PC 제품 목록',
  description: '추천 엔진이 사용하는 PC 제품 목록',
};

export default async function ProductsPage() {
  const data = await fetchProducts({ page: 1, pageSize: 20 }).catch(() => null);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold">제품 목록</h1>
      {!data ? (
        <div className="mt-8 rounded-xl bg-white/70 p-6 text-slate-700 shadow-sm">
          제품 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.
        </div>
      ) : (
        <>
          <p className="mt-2 text-slate-700">
            총 {data.total}개 중 {data.items.length}개 표시
          </p>
          <ul className="mt-8 grid gap-4">
            {data.items.map((item) => (
              <li key={item.id} className="rounded-xl bg-white/80 p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold">{item.name}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {item.category} · {item.price}만원 · RAM {item.ram}GB · Storage {item.storage}GB
                    </p>
                  </div>
                  <Link className="text-sm font-medium text-teal-700" href={`/products/${item.id}`}>
                    상세 보기
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
