export type UseCase = 'dev' | 'gaming' | 'editing' | 'office';
export type Preference = 'silent' | 'balanced' | 'performance';

export type RecommendResponse = {
  input: {
    use: UseCase;
    budget: number;
    preference: Preference;
  };
  results: Array<{
    id: string;
    name: string;
    score: number;
    reason: string;
  }>;
};

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

export async function fetchRecommend(params: {
  use: UseCase;
  budget: number;
  preference: Preference;
  limit: number;
}): Promise<RecommendResponse> {
  const query = new URLSearchParams({
    use: params.use,
    budget: String(params.budget),
    preference: params.preference,
    limit: String(params.limit),
  });

  const response = await fetch(`${BASE_URL}/recommend?${query.toString()}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch recommendation: ${response.status}`);
  }

  return response.json() as Promise<RecommendResponse>;
}
