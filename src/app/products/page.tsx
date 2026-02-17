import Link from 'next/link';
import { Metadata } from 'next';
import { fetchProducts } from '@/lib/api';

export const revalidate = 60;
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'PC 제품 목록',
  description: '추천 엔진이 사용하는 PC 제품 목록',
};

type SearchParams = {
  page?: string;
  pageSize?: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function makeProductsUrl(page: number, pageSize: number) {
  return `/products?page=${page}&pageSize=${pageSize}`;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const pageRaw = Number(searchParams.page ?? '1');
  const pageSizeRaw = Number(searchParams.pageSize ?? '20');
  const pageSize = clamp(Number.isNaN(pageSizeRaw) ? 20 : pageSizeRaw, 1, 50);
  const requestedPage = Number.isNaN(pageRaw) ? 1 : pageRaw;

  const firstData = await fetchProducts({ page: requestedPage, pageSize }).catch(() => null);

  if (!firstData) {
    return (
      <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-bold">제품 목록</h1>
        <div className="mt-8 rounded-xl bg-white/70 p-6 text-slate-700 shadow-sm">
          제품 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.
        </div>
      </main>
    );
  }

  const page = clamp(requestedPage, 1, firstData.totalPages);
  const data =
    page === requestedPage ? firstData : await fetchProducts({ page, pageSize }).catch(() => firstData);
  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(data.totalPages, page + 1);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold">제품 목록</h1>
      <p className="mt-2 text-slate-700">
        총 {data.total}개 · 페이지 {page}/{data.totalPages} · 현재 {data.items.length}개 표시
      </p>
      <div className="mt-4 flex items-center gap-2 text-sm">
        <span className="text-slate-600">페이지 크기</span>
        {[10, 20, 50].map((size) => (
          <Link
            key={size}
            href={makeProductsUrl(1, size)}
            className={`rounded-lg border px-3 py-1.5 ${
              pageSize === size ? 'border-teal-700 bg-teal-50 text-teal-800' : 'border-slate-300 text-slate-700'
            }`}
          >
            {size}
          </Link>
        ))}
      </div>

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

      <div className="mt-8 flex items-center gap-3">
        <Link
          className={`rounded-lg border px-3 py-2 text-sm ${page <= 1 ? 'pointer-events-none border-slate-200 text-slate-400' : 'border-slate-300 text-slate-700'}`}
          href={makeProductsUrl(prevPage, pageSize)}
        >
          이전
        </Link>
        <Link
          className={`rounded-lg border px-3 py-2 text-sm ${page >= data.totalPages ? 'pointer-events-none border-slate-200 text-slate-400' : 'border-slate-300 text-slate-700'}`}
          href={makeProductsUrl(nextPage, pageSize)}
        >
          다음
        </Link>
      </div>
    </main>
  );
}
