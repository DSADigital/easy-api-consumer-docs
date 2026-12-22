import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { Callout } from "@/components/molecules/Callout";
import { ExternalLink } from "@/components/atoms/ExternalLink";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { InlineCode } from "@/components/atoms/InlineCode";
import { GITHUB_URL } from "@/lib/constants";

export function ChangelogPage() {
  return (
    <DocArticle
      title="Versão 1.4.2"
      description="Interceptors de request/response/error, refresh token automático com fila única, headers opt-in e compatibilidade plena com Node.js ESM."
      toc={[
        { id: "pilares", title: "O que mudou na 1.4.x" },
        { id: "opt-in", title: "Headers opt-in (1.4.1+)" },
        { id: "breaking", title: "Breaking changes e migração" },
        { id: "seguranca", title: "Compatibilidade e segurança" },
      ]}
    >
      <HeadingAnchor id="pilares">O que mudou na 1.4.x</HeadingAnchor>
      <p>
        A linha <InlineCode>1.4</InlineCode> evolui o cliente HTTP com quatro pilares:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-guide-text">Interceptors:</strong> canais{" "}
          <InlineCode>request</InlineCode>, <InlineCode>response</InlineCode> e{" "}
          <InlineCode>error</InlineCode> em ordem FIFO, com{" "}
          <InlineCode>use</InlineCode>, <InlineCode>eject</InlineCode>/
          <InlineCode>remove</InlineCode>, <InlineCode>enable</InlineCode>/
          <InlineCode>disable</InlineCode> e <InlineCode>context.retry()</InlineCode>.
        </li>
        <li>
          <strong className="text-guide-text">Refresh token automático:</strong>{" "}
          detecção de <InlineCode>401</InlineCode> com fila única (
          <InlineCode>refreshPromise</InlineCode>), reexecução das requests
          pendentes e prevenção de loops infinitos.
        </li>
        <li>
          <strong className="text-guide-text">Tokens desacoplados:</strong>{" "}
          <InlineCode>TokenManager</InlineCode>, interface{" "}
          <InlineCode>ITokenStorage</InlineCode> e helpers de refresh token (
          <InlineCode>getRefreshToken</InlineCode>,{" "}
          <InlineCode>setRefreshToken</InlineCode>,{" "}
          <InlineCode>clearRefreshToken</InlineCode>).
        </li>
        <li>
          <strong className="text-guide-text">Query params e cache inteligente:</strong>{" "}
          suporte a <InlineCode>params</InlineCode> em{" "}
          <InlineCode>IRequestOptions</InlineCode> e invalidação automática de
          cache em mutações (<InlineCode>invalidateRelatedCache</InlineCode>).
        </li>
      </ul>
      <p>
        O changelog técnico da biblioteca está em{" "}
        <ExternalLink href={`${GITHUB_URL}/blob/main/docs/changelog/CHANGELOG_1_4.md`}>
          CHANGELOG_1_4.md
        </ExternalLink>{" "}
        e as notas de atualização em{" "}
        <ExternalLink href={`${GITHUB_URL}/blob/main/docs/versions/UPDATE_1_4.md`}>
          UPDATE_1_4.md
        </ExternalLink>
        .
      </p>

      <HeadingAnchor id="opt-in">Headers opt-in (1.4.1+)</HeadingAnchor>
      <p>
        Para evitar envio inesperado de headers e bloqueios de CORS em backends
        restritos, <InlineCode>device-platform</InlineCode>,{" "}
        <InlineCode>eac-version</InlineCode> e{" "}
        <InlineCode>ngrok-skip-browser-warning</InlineCode> passaram a ser{" "}
        <strong className="text-guide-text">opt-in</strong> via{" "}
        <InlineCode>IRequestOptions</InlineCode>:
      </p>
      <CodeBlock
        code={`await api.get("/metrics", {
  includesDevicePlatform: true,
  showEACVersion: true,
  ngrokSkipBrowserWarning: true,
});`}
      />

      <HeadingAnchor id="breaking">Breaking changes e migração</HeadingAnchor>
      <p>
        <strong className="text-guide-text">Configuração obrigatória.</strong>{" "}
        <InlineCode>IApiConfig.baseURL</InlineCode> é obrigatório na assinatura
        de <InlineCode>createApi</InlineCode> e{" "}
        <InlineCode>EasyAPIConsumer</InlineCode>.
      </p>
      <p>
        <strong className="text-guide-text">Cookies (desde a 1.3.0).</strong> O
        padrão continua <InlineCode>credentials: &quot;same-origin&quot;</InlineCode>.
        Para APIs cross-origin com cookie de sessão, use{" "}
        <InlineCode>credentials: &quot;include&quot;</InlineCode>.
      </p>
      <Callout tone="warn" title="Retry de barra">
        A segunda tentativa em 404/405 roda apenas em métodos idempotentes (
        <InlineCode>GET</InlineCode>, <InlineCode>HEAD</InlineCode> e{" "}
        <InlineCode>OPTIONS</InlineCode>).
      </Callout>

      <HeadingAnchor id="seguranca">Compatibilidade e segurança</HeadingAnchor>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Guardas para <InlineCode>window</InlineCode>,{" "}
          <InlineCode>localStorage</InlineCode>,{" "}
          <InlineCode>sessionStorage</InlineCode>,{" "}
          <InlineCode>navigator</InlineCode> e <InlineCode>CustomEvent</InlineCode>{" "}
          garantem execução segura em Node.js ESM e SSR.
        </li>
        <li>
          <InlineCode>transformKeys</InlineCode> filtra{" "}
          <InlineCode>__proto__</InlineCode>, <InlineCode>constructor</InlineCode> e{" "}
          <InlineCode>prototype</InlineCode> contra Prototype Pollution.
        </li>
        <li>
          O IP do dispositivo só entra no header se passar na validação de IPv4 ou
          IPv6, com timeout de 5 segundos.
        </li>
      </ul>
    </DocArticle>
  );
}
