import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { InlineCode } from "@/components/atoms/InlineCode";

export function ApiReferencePage() {
  return (
    <DocArticle
      title="API Reference"
      description="Mapa da classe EasyAPIConsumer, interceptors, autenticação e tipos públicos da 1.4.2."
      toc={[
        { id: "classe", title: "EasyAPIConsumer" },
        { id: "config", title: "IApiConfig e IAuthConfig" },
        { id: "iapi", title: "IApi" },
        { id: "options", title: "IRequestOptions" },
        { id: "interceptors", title: "Interceptors" },
        { id: "cache-entry", title: "ICacheEntry" },
        { id: "exports", title: "Exports" },
      ]}
    >
      <HeadingAnchor id="classe">EasyAPIConsumer</HeadingAnchor>
      <CodeBlock
        filename="index.ts"
        code={`class EasyAPIConsumer {
  api: IApi;
  noAuth: { auth: false };
  readonly version: string;
  readonly interceptors: InterceptorRegistry;
  readonly authManager: TokenManager;
  request: typeof request;
  token: {
    getAuthToken(): string | null;
    setAuthToken(token: string): void;
    clearAuthToken(): void;
    getRefreshToken(): string | null;
    setRefreshToken(token: string): void;
    clearRefreshToken(): void;
  };
  functions: {
    snakeToCamel(value: string): string;
    toCamelCase<T>(obj: T): T;
    toSnakeCase<T>(obj: T): T;
    ensureArray<T>(value: T | T[] | null | undefined): T[];
    transformKeys(obj: unknown, transform: (key: string) => string): unknown;
  };
  utils: {
    getDeviceType(): DeviceType;
    getDeviceIpAddress(): Promise<string>;
    getDevicePlatform(): DevicePlatform;
  };
  cache: {
    clearAll(): void;
    invalidateRelated(url: string): void;
  };

  constructor(config: IApiConfig);
}`}
      />

      <HeadingAnchor id="config">IApiConfig e IAuthConfig</HeadingAnchor>
      <CodeBlock
        filename="IApiConfig.ts / IAuthConfig.ts"
        code={`interface IApiConfig {
  baseURL: string;
  auth?: IAuthConfig;
  headers?: Record<string, string>;
  timeout?: number;
  credentials?: RequestCredentials;
}

interface ITokenPair {
  accessToken: string;
  refreshToken?: string;
}

interface ITokenStorage {
  getAccessToken: () => string | null | Promise<string | null>;
  setAccessToken: (token: string) => void | Promise<void>;
  getRefreshToken?: () => string | null | Promise<string | null>;
  setRefreshToken?: (token: string) => void | Promise<void>;
  clearTokens: () => void | Promise<void>;
}

interface IAuthConfig {
  tokenStorage?: ITokenStorage;
  refreshEndpoint?: string;
  refreshMethod?: string;
  onRefreshToken?: (refreshToken: string) => Promise<ITokenPair | string>;
  extractTokens?: (responseData: unknown) => ITokenPair;
  onAuthFailure?: (error: unknown) => void | Promise<void>;
  autoRefresh?: boolean;
}`}
      />

      <HeadingAnchor id="iapi">IApi</HeadingAnchor>
      <p>
        Os métodos aceitam <InlineCode>options?: IRequestOptions</InlineCode> com
        tipagem estrita.
      </p>
      <CodeBlock
        code={`interface IApi {
  get<T = unknown>(path: string, options?: IRequestOptions): Promise<T>;
  post<T = unknown>(path: string, body?: unknown, options?: IRequestOptions): Promise<T>;
  put<T = unknown>(path: string, body?: unknown, options?: IRequestOptions): Promise<T>;
  patch<T = unknown>(path: string, body?: unknown, options?: IRequestOptions): Promise<T>;
  delete<T = unknown>(path: string, options?: IRequestOptions): Promise<T>;
}`}
      />

      <HeadingAnchor id="options">IRequestOptions</HeadingAnchor>
      <CodeBlock
        filename="IRequestOptions.ts"
        code={`interface IRequestOptions {
  body?: unknown;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | null | undefined>;
  signal?: AbortSignal;
  timeout?: number;
  auth?: boolean;
  silent401?: boolean;
  camelCase?: boolean;
  bodyAsIs?: boolean;
  skipSlashRetry?: boolean;
  includesDeviceType?: boolean;
  includesDeviceIpAddress?: boolean;
  includesDevicePlatform?: boolean;
  showEACVersion?: boolean;
  ngrokSkipBrowserWarning?: boolean;
  useCache?: boolean;
  maxCacheAge?: number;
  invalidateCacheOnMutation?: boolean;
  skipAuthRefresh?: boolean;
  credentials?: RequestCredentials;
  interceptors?: InterceptorRegistry;
  authManager?: TokenManager;
}`}
      />

      <HeadingAnchor id="interceptors">Interceptors</HeadingAnchor>
      <CodeBlock
        filename="IInterceptor.ts"
        code={`interface IRequestConfig extends IRequestOptions {
  method: string;
  url: string;
  headers: Record<string, string>;
  params?: Record<string, string | number | boolean | null | undefined>;
}

interface IResponseContext {
  response: Response;
  config: IRequestConfig;
  status: number;
  headers: Headers;
}

interface IErrorContext {
  config: IRequestConfig;
  response?: Response;
  status?: number;
  retry: () => Promise<unknown>;
}`}
      />

      <HeadingAnchor id="cache-entry">ICacheEntry</HeadingAnchor>
      <CodeBlock
        code={`interface ICacheEntry<T = unknown> {
  data: T;
  timestamp: number;
  maxAge: number;
}`}
      />

      <HeadingAnchor id="exports">Exports</HeadingAnchor>
      <p>
        Além da classe <InlineCode>EasyAPIConsumer</InlineCode>, o pacote exporta{" "}
        <InlineCode>createApi</InlineCode>, <InlineCode>request</InlineCode>,{" "}
        <InlineCode>noAuth</InlineCode>, <InlineCode>ApiError</InlineCode>,{" "}
        <InlineCode>EAC_VERSION</InlineCode>, <InlineCode>TokenManager</InlineCode>,{" "}
        <InlineCode>InterceptorManager</InlineCode>,{" "}
        <InlineCode>InterceptorRegistry</InlineCode>,{" "}
        <InlineCode>createInterceptors</InlineCode>, os helpers de token (incluindo
        refresh), as funções de transformação, os utilitários de dispositivo e{" "}
        <InlineCode>clearAllCacheEntries</InlineCode> /{" "}
        <InlineCode>invalidateRelatedCache</InlineCode>.
      </p>
    </DocArticle>
  );
}
