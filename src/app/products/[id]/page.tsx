import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ApiError, fetchProductById } from '@/lib/api';

export const revalidate = 60;

type Params = { id: string };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return {
    title: `제품 상세 - ${params.id}`,
    description: `PC 제품 상세 정보 (${params.id})`,
  };
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const product = await fetchProductById(params.id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  });

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="mt-2 text-slate-700">
        {product.category} · {product.price}만원
      </p>

      <section className="mt-8 rounded-xl bg-white/80 p-6 shadow-sm">
        <h2 className="text-lg font-semibold">핵심 스펙</h2>
        <ul className="mt-3 grid gap-2 text-slate-700">
          <li>CPU Score: {product.cpuScore}</li>
          <li>GPU Score: {product.gpuScore}</li>
          <li>RAM: {product.ram}GB</li>
          <li>Storage: {product.storage}GB</li>
          <li>Noise Level: {product.noiseLevel}</li>
          <li>Power Usage: {product.powerUsage}</li>
        </ul>
      </section>

      {product.spec ? (
        <section className="mt-5 rounded-xl bg-white/80 p-6 shadow-sm">
          <h2 className="text-lg font-semibold">세부 정보</h2>
          <ul className="mt-3 grid gap-2 text-slate-700">
            <li>CPU: {product.spec.cpuName}</li>
            <li>GPU: {product.spec.gpuName ?? '내장 그래픽'}</li>
            <li>Architecture: {product.spec.architecture}</li>
            <li>Docker: {product.spec.supportsDocker ? '지원' : '미지원'}</li>
            <li>Virtualization: {product.spec.supportsVirtualization ? '지원' : '미지원'}</li>
          </ul>
        </section>
      ) : null}

      <section className="mt-5 rounded-xl bg-white/80 p-6 shadow-sm">
        <h2 className="text-lg font-semibold">추천 태그</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-sm">
              {tag}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
