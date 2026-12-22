import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { Callout } from "@/components/molecules/Callout";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { InlineCode } from "@/components/atoms/InlineCode";

export function AuthenticatedRequestsPage() {
  return (
    <DocArticle
      title="Requests autenticadas"
      description="Por padrão auth é true. Configure refresh token automático com fila única para 401 ou desligue o Bearer com noAuth."
      toc={[
        { id: "ligar-desligar", title: "Ligar e desligar" },
        { id: "noauth", title: "noAuth" },
        { id: "refresh-token", title: "Refresh token automático" },
        { id: "unauthorized", title: "Evento 401" },
        { id: "cookies", title: "Cookies" },
      ]}
    >
      <HeadingAnchor id="ligar-desligar">Ligar e desligar</HeadingAnchor>
      <CodeBlock
        code={`api.get("/auth/me");
api.post("/auth/login", body, { auth: false });`}
      />

      <HeadingAnchor id="noauth">noAuth</HeadingAnchor>
      <p>
        <InlineCode>noAuth</InlineCode> é o atalho <InlineCode>{`{ auth: false }`}</InlineCode>.
      </p>
      <CodeBlock
        code={`api.post("/public/status", undefined, easyApi.noAuth);`}
      />

      <HeadingAnchor id="refresh-token">Refresh token automático</HeadingAnchor>
      <p>
        Ao configurar <InlineCode>auth.refreshEndpoint</InlineCode> ou{" "}
        <InlineCode>auth.onRefreshToken</InlineCode> no{" "}
        <InlineCode>EasyAPIConsumer</InlineCode>, respostas{" "}
        <InlineCode>401 Unauthorized</InlineCode> disparam a renovação automática
        do <InlineCode>access_token</InlineCode>:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-guide-text">Fila única de concorrência:</strong>{" "}
          se várias requests falharem com <InlineCode>401</InlineCode> ao mesmo
          tempo, apenas <strong className="text-guide-text">uma</strong> chamada
          de refresh é feita (<InlineCode>refreshPromise</InlineCode>); todas as
          pendentes aguardam e são reexecutadas com o novo token.
        </li>
        <li>
          <strong className="text-guide-text">Prevenção de loops:</strong> o
          endpoint de refresh não intercepta a si mesmo, e requests já
          reexecutadas ou marcadas com <InlineCode>skipAuthRefresh: true</InlineCode>{" "}
          não iniciam novo ciclo de refresh.
        </li>
        <li>
          <strong className="text-guide-text">Falha na renovação:</strong> se o
          refresh falhar, os tokens são limpos,{" "}
          <InlineCode>onAuthFailure(error)</InlineCode> é chamado e o evento{" "}
          <InlineCode>auth:unauthorized</InlineCode> é disparado no browser.
        </li>
      </ul>
      <CodeBlock
        filename="refresh.ts"
        code={`const easyApi = new EasyAPIConsumer({
  baseURL: "https://api.site.com",
  auth: {
    refreshEndpoint: "/auth/refresh",
    refreshMethod: "POST", // padrão
    extractTokens: (data: any) => ({
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
    }),
    onAuthFailure: () => {
      window.location.assign("/login");
    },
  },
});`}
      />

      <HeadingAnchor id="unauthorized">Evento 401</HeadingAnchor>
      <p>
        Se a resposta for 401, a autenticação estiver ligada, não houver refresh
        bem-sucedido e <InlineCode>silent401</InlineCode> for falso, o client:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>remove o token do storage;</li>
        <li>
          dispara <InlineCode>window</InlineCode> com{" "}
          <InlineCode>auth:unauthorized</InlineCode>.
        </li>
      </ul>
      <CodeBlock
        code={`window.addEventListener("auth:unauthorized", () => {
  window.location.assign("/login");
});`}
      />
      <Callout tone="tip">
        Use <InlineCode>silent401: true</InlineCode> em health checks ou tentativas
        de refresh para não deslogar o usuário no primeiro 401.
      </Callout>

      <HeadingAnchor id="cookies">Cookies</HeadingAnchor>
      <p>
        O header Bearer e os cookies são independentes. O padrão{" "}
        <InlineCode>same-origin</InlineCode> não envia cookies para outro domínio.
        Sessão via cookie em API cruzada exige{" "}
        <InlineCode>credentials: &quot;include&quot;</InlineCode> e CORS no backend
        com <InlineCode>Access-Control-Allow-Credentials</InlineCode>.
      </p>
    </DocArticle>
  );
}
