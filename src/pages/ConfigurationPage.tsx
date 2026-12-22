import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { Callout } from "@/components/molecules/Callout";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { InlineCode } from "@/components/atoms/InlineCode";

export function ConfigurationPage() {
  return (
    <DocArticle
      title="Configuração"
      description="Configure URL base, autenticação automática, headers padrão, timeout e política de credenciais na instância do EasyAPIConsumer."
      toc={[
        { id: "iapiconfig", title: "IApiConfig" },
        { id: "headers-padrao", title: "Headers padrão" },
      ]}
    >
      <HeadingAnchor id="iapiconfig">IApiConfig</HeadingAnchor>
      <CodeBlock
        filename="IApiConfig.ts"
        code={`export interface IApiConfig {
  baseURL: string;
  auth?: IAuthConfig;
  headers?: Record<string, string>;
  timeout?: number;
  credentials?: RequestCredentials;
}`}
      />
      <p>
        O <InlineCode>baseURL</InlineCode> é concatenado ao path em cada método:{" "}
        <InlineCode>config.baseURL + path</InlineCode>. Evite barra duplicada —
        use <InlineCode>https://api.site.com</InlineCode> e paths como{" "}
        <InlineCode>/auth/login</InlineCode>. As opções{" "}
        <InlineCode>headers</InlineCode>, <InlineCode>timeout</InlineCode> (padrão{" "}
        <InlineCode>30000</InlineCode> ms) e <InlineCode>credentials</InlineCode>{" "}
        (padrão <InlineCode>&quot;same-origin&quot;</InlineCode>) servem como padrão
        da instância e podem ser sobrescritas por request.
      </p>

      <HeadingAnchor id="headers-padrao">Headers padrão</HeadingAnchor>
      <p>
        Por padrão, toda request envia <InlineCode>Content-Type: application/json</InlineCode>{" "}
        (omitido quando o body é <InlineCode>FormData</InlineCode>) e{" "}
        <InlineCode>Authorization: Bearer …</InlineCode> quando há token e{" "}
        <InlineCode>auth !== false</InlineCode>.
      </p>
      <p>
        Headers extras de diagnóstico e túnel agora são{" "}
        <strong className="text-guide-text">opt-in</strong> via{" "}
        <InlineCode>IRequestOptions</InlineCode> para evitar problemas de CORS em
        backends restritos:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <InlineCode>includesDevicePlatform: true</InlineCode> — envia{" "}
          <InlineCode>device-platform</InlineCode> (<InlineCode>Phone</InlineCode>,{" "}
          <InlineCode>Tablet</InlineCode> ou <InlineCode>Desktop</InlineCode>)
        </li>
        <li>
          <InlineCode>showEACVersion: true</InlineCode> — envia{" "}
          <InlineCode>eac-version</InlineCode> com a versão da biblioteca
        </li>
        <li>
          <InlineCode>ngrokSkipBrowserWarning: true</InlineCode> — envia{" "}
          <InlineCode>ngrok-skip-browser-warning: 1</InlineCode> para túneis de
          desenvolvimento
        </li>
      </ul>
      <Callout tone="warn" title="Cookies (same-origin)">
        O padrão é <InlineCode>credentials: &quot;same-origin&quot;</InlineCode>.
        Cookies de outra origem não saem sozinhos. Para sessão cross-origin,
        configure <InlineCode>credentials: &quot;include&quot;</InlineCode> na
        instância ou na request.
      </Callout>
    </DocArticle>
  );
}
