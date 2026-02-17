'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { useRecommendStore } from '@/store/recommend-store';

const useRouteMap = {
  dev: 'developer',
  gaming: 'gaming',
  editing: 'editing',
  office: 'office',
} as const;

export function RecommendForm() {
  const router = useRouter();
  const { input, setInput } = useRecommendStore();
  const [pending, setPending] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);

    const pathUse = useRouteMap[input.use];
    const query = new URLSearchParams({
      preference: input.preference,
      limit: String(input.limit),
    });

    router.push(`/recommend/${pathUse}/${input.budget}?${query.toString()}`);
    setPending(false);
  };

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4 rounded-2xl bg-white/70 p-6 shadow-sm">
      <label className="grid gap-2">
        <span className="text-sm font-medium">용도</span>
        <select
          className="rounded-lg border border-slate-200 px-3 py-2"
          value={input.use}
          onChange={(event) => setInput({ use: event.target.value as typeof input.use })}
        >
          <option value="dev">개발</option>
          <option value="gaming">게이밍</option>
          <option value="editing">편집</option>
          <option value="office">사무</option>
        </select>
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-medium">예산 (만원)</span>
        <input
          type="number"
          min={1}
          className="rounded-lg border border-slate-200 px-3 py-2"
          value={input.budget}
          onChange={(event) => setInput({ budget: Number(event.target.value) })}
        />
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-medium">선호</span>
        <select
          className="rounded-lg border border-slate-200 px-3 py-2"
          value={input.preference}
          onChange={(event) => setInput({ preference: event.target.value as typeof input.preference })}
        >
          <option value="balanced">균형</option>
          <option value="silent">저소음</option>
          <option value="performance">고성능</option>
        </select>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-lg bg-accent px-4 py-3 text-white disabled:opacity-60"
      >
        추천 받기
      </button>
    </form>
  );
}
