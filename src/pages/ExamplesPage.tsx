import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";

export function ExamplesPage() {
  return (
    <DocArticle
      title="Exemplos"
      description="Exemplos práticos com refresh token automático, interceptors, query params, cache e headers opt-in."
      toc={[
        { id: "refresh-storage", title: "Refresh token e storage" },
        { id: "interceptors", title: "Interceptors" },
        { id: "auth-api", title: "authApi" },
        { id: "ui", title: "Na interface" },
        { id: "cache", title: "Cache e params" },
        { id: "cookies", title: "Cookies cross-origin" },
      ]}
    >
      <HeadingAnchor id="refresh-storage">Refresh token e storage</HeadingAnchor>
      <CodeBlock
        filename="@/lib/api.ts"
        code={`import { EasyAPIConsumer, type ITokenStorage } from "easy-api-consumer";

let accessToken: string | null = null;
let refreshToken: string | null = null;

const memoryStorage: ITokenStorage = {
  getAccessToken: () => accessToken,
  setAccessToken: (t) => { accessToken = t; },
  getRefreshToken: () => refreshToken,
  setRefreshToken: (t) => { refreshToken = t; },
  clearTokens: () => { accessToken = null; refreshToken = null; },
};

export const easyApi = new EasyAPIConsumer({
  baseURL: "https://api.site.com",
  auth: {
    tokenStorage: memoryStorage,
    refreshEndpoint: "/auth/refresh",
    onAuthFailure: () => {
      console.warn("Sessão expirada");
    },
  },
});`}
      />

      <HeadingAnchor id="interceptors">Interceptors</HeadingAnchor>
      <CodeBlock
        filename="@/lib/interceptors.ts"
        code={`import { ApiError } from "easy-api-consumer";
import { easyApi } from "./api";

easyApi.interceptors.request.use((config) => {
  config.headers["x-request-id"] = crypto.randomUUID();
  return config;
});

easyApi.interceptors.error.use((error, ctx) => {
  if (error instanceof ApiError) {
    console.error(\`[HTTP \${error.status}] \${ctx.config.url}:\`, error.detail);
  }
});`}
      />

      <HeadingAnchor id="auth-api">authApi</HeadingAnchor>
      <CodeBlock
        filename="@/lib/endpoints/auth.ts"
        code={`import { api } from "../api";

export const authApi = {
  login: (body: { email: string; password: string }) =>
    api.post("/auth/login", body, {
      auth: false,
      includesDeviceType: true,
      includesDeviceIpAddress: true,
    }),

  register: (body: { username: string; email: string; password: string }) =>
    api.post("/auth/register", body, { auth: false }),

  me: () => api.get("/auth/me"),

  logout: () => api.post("/auth/logout"),
};`}
      />

      <HeadingAnchor id="ui">Na interface</HeadingAnchor>
      <CodeBlock
        filename="LoginForm.tsx"
        code={`import { authApi } from "@/lib/endpoints/auth";
import { setAuthToken } from "@/lib/api";

async function onSubmit(email: string, password: string) {
  const data = await authApi.login({ email, password });
  const token =
    data && typeof data === "object" && "access_token" in data
      ? String((data as { access_token: string }).access_token)
      : null;

  if (token) setAuthToken(token);

  return authApi.me();
}`}
      />

      <HeadingAnchor id="cache">Cache e params</HeadingAnchor>
      <CodeBlock
        filename="@/lib/endpoints/catalog.ts"
        code={`export const catalogApi = {
  categories: (page = 1) =>
    api.get("/categories", {
      params: { page, limit: 20 },
      useCache: true,
      maxCacheAge: 60_000,
    }),

  createCategory: (name: string) =>
    api.post("/categories", { name }), // invalida cache de /categories
};`}
      />

      <HeadingAnchor id="cookies">Cookies cross-origin</HeadingAnchor>
      <CodeBlock
        code={`api.get("/auth/me", {
  credentials: "include",
});`}
      />
    </DocArticle>
  );
}
