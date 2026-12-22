import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { Callout } from "@/components/molecules/Callout";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { InlineCode } from "@/components/atoms/InlineCode";

export function AuthenticationPage() {
  return (
    <DocArticle
      title="Tokens"
      description="Gerencie access_token e refresh_token com os helpers padrão em localStorage ou conecte qualquer ITokenStorage customizado para Node.js, SSR ou mobile."
      toc={[
        { id: "helpers", title: "Helpers" },
        { id: "storage", title: "Storage padrão" },
        { id: "custom-storage", title: "ITokenStorage customizado" },
      ]}
    >
      <HeadingAnchor id="helpers">Helpers</HeadingAnchor>
      <CodeBlock
        code={`const { token } = easyApi;

token.setAuthToken(jwt);
token.getAuthToken(); // string | null
token.clearAuthToken();

token.setRefreshToken(refreshJwt);
token.getRefreshToken(); // string | null
token.clearRefreshToken();`}
      />
      <p>
        Depois do login, persista o <InlineCode>access_token</InlineCode> (e, se
        usar refresh automático, o <InlineCode>refresh_token</InlineCode>). As
        próximas requests autenticadas leem esse valor automaticamente via{" "}
        <InlineCode>TokenManager</InlineCode>.
      </p>

      <HeadingAnchor id="storage">Storage padrão</HeadingAnchor>
      <p>
        No browser, os helpers padrão usam <InlineCode>localStorage</InlineCode>{" "}
        com as chaves <InlineCode>access_token</InlineCode> e{" "}
        <InlineCode>refresh_token</InlineCode>. Em ambientes sem{" "}
        <InlineCode>localStorage</InlineCode> (Node.js/SSR), retornam{" "}
        <InlineCode>null</InlineCode> com segurança.
      </p>
      <Callout tone="warn">
        <InlineCode>localStorage</InlineCode> é acessível a scripts da página. Um
        XSS lê o Bearer. Não use este padrão para tokens de longa duração; no
        backend, prefira cookies HttpOnly.
      </Callout>

      <HeadingAnchor id="custom-storage">ITokenStorage customizado</HeadingAnchor>
      <p>
        Para armazenar tokens em memória (Node.js/testes),{" "}
        <InlineCode>sessionStorage</InlineCode>, SecureStore ou outro backend
        síncrono/assíncrono, passe <InlineCode>auth.tokenStorage</InlineCode> na
        configuração:
      </p>
      <CodeBlock
        filename="memory-storage.ts"
        code={`import { EasyAPIConsumer, type ITokenStorage } from "easy-api-consumer";

let accessToken: string | null = null;
let refreshToken: string | null = null;

const memoryStorage: ITokenStorage = {
  getAccessToken: () => accessToken,
  setAccessToken: (t) => { accessToken = t; },
  getRefreshToken: () => refreshToken,
  setRefreshToken: (t) => { refreshToken = t; },
  clearTokens: () => {
    accessToken = null;
    refreshToken = null;
  },
};

const easyApi = new EasyAPIConsumer({
  baseURL: "https://api.site.com",
  auth: { tokenStorage: memoryStorage },
});`}
      />
    </DocArticle>
  );
}
