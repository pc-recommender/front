export type UseCase = 'dev' | 'gaming' | 'editing' | 'office';
export type Preference = 'silent' | 'balanced' | 'performance';

export type ScoreBreakdown = {
  cpu: number;
  gpu: number;
  ram: number;
  storage: number;
  preferenceBonus: number;
};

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
    breakdown: ScoreBreakdown;
    reason: string;
  }>;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  cpuScore: number;
  gpuScore: number;
  ram: number;
  storage: number;
  noiseLevel: number;
  powerUsage: number;
  createdAt: string;
  spec: {
    id: string;
    productId: string;
    cpuName: string;
    gpuName: string | null;
    architecture: string;
    supportsDocker: boolean;
    supportsVirtualization: boolean;
  } | null;
};

export type ProductsResponse = {
  items: Product[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type ProductDetailResponse = Product & {
  tags: string[];
};

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(status: number, message: string, details: unknown = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const raw = await response.text();
    let details: unknown = raw;
    let message = `Failed request: ${response.status}`;

    if (raw) {
      try {
        const parsed = JSON.parse(raw) as { message?: string | string[] };
        details = parsed;
        if (Array.isArray(parsed.message)) {
          message = parsed.message.join(', ');
        } else if (parsed.message) {
          message = parsed.message;
        }
      } catch {
        // keep raw string as details
      }
    }

    throw new ApiError(response.status, message, details);
  }
  return response.json() as Promise<T>;
}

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

  return parseResponse<RecommendResponse>(response);
}

export async function fetchProducts(params: { page?: number; pageSize?: number }): Promise<ProductsResponse> {
  const query = new URLSearchParams({
    page: String(params.page ?? 1),
    pageSize: String(params.pageSize ?? 20),
  });

  const response = await fetch(`${BASE_URL}/products?${query.toString()}`, {
    next: { revalidate: 60 },
  });

  return parseResponse<ProductsResponse>(response);
}

export async function fetchProductById(id: string): Promise<ProductDetailResponse> {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 60 },
  });

  return parseResponse<ProductDetailResponse>(response);
}
