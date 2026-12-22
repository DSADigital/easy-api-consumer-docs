import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { OptionRow } from "@/components/molecules/OptionRow";
import { Callout } from "@/components/molecules/Callout";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { InlineCode } from "@/components/atoms/InlineCode";

export function InterceptorsPage() {
  return (
    <DocArticle
      title="Interceptors"
      description="Pipeline extensível de request, response e error com execução em ordem FIFO, controle dinâmico (enable/disable) e remoção (eject)."
      toc={[
        { id: "canais", title: "Canais disponíveis" },
        { id: "metodos", title: "Métodos do gerenciador" },
        { id: "exemplo", title: "Exemplo completo" },
        { id: "erros-retry", title: "Recuperação e retry" },
      ]}
    >
      <HeadingAnchor id="canais">Canais disponíveis</HeadingAnchor>
      <p>
        Cada instância de <InlineCode>EasyAPIConsumer</InlineCode> expõe um
        registro isolado em <InlineCode>easyApi.interceptors</InlineCode> com
        três canais:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <InlineCode>interceptors.request</InlineCode> — executados antes do
          envio em ordem FIFO. Recebem <InlineCode>IRequestConfig</InlineCode> e
          podem alterar <InlineCode>headers</InlineCode>,{" "}
          <InlineCode>params</InlineCode>, <InlineCode>body</InlineCode> e demais
          opções.
        </li>
        <li>
          <InlineCode>interceptors.response</InlineCode> — executados após o
          sucesso em ordem FIFO. Recebem <InlineCode>(data, context)</InlineCode>{" "}
          e podem transformar o payload retornado.
        </li>
        <li>
          <InlineCode>interceptors.error</InlineCode> — executados em erros HTTP,
          de rede ou falha de refresh. Recebem{" "}
          <InlineCode>(error, context)</InlineCode> com acesso a{" "}
          <InlineCode>context.retry()</InlineCode>.
        </li>
      </ul>

      <HeadingAnchor id="metodos">Métodos do gerenciador</HeadingAnchor>
      <div className="rounded-xl border border-guide-border bg-guide-elevated px-4">
        <OptionRow name="use(handler, options?)" type="number">
          Registra um handler e devolve seu ID numérico. Aceita{" "}
          <InlineCode>{`{ enabled?: boolean }`}</InlineCode>.
        </OptionRow>
        <OptionRow name="eject(id) / remove(id)" type="boolean">
          Remove permanentemente o interceptor pelo ID.
        </OptionRow>
        <OptionRow name="enable(id) / disable(id)" type="boolean">
          Ativa ou desativa temporariamente um interceptor sem removê-lo.
        </OptionRow>
        <OptionRow name="isEnabled(id)" type="boolean">
          Retorna se o interceptor está registrado e ativo.
        </OptionRow>
        <OptionRow name="clear()" type="void">
          Remove todos os interceptors daquele canal (use{" "}
          <InlineCode>interceptors.clearAll()</InlineCode> para limpar os três
          canais).
        </OptionRow>
      </div>

      <HeadingAnchor id="exemplo">Exemplo completo</HeadingAnchor>
      <CodeBlock
        filename="interceptors.ts"
        code={`import { EasyAPIConsumer, ApiError } from "easy-api-consumer";

const easyApi = new EasyAPIConsumer({ baseURL: "https://api.site.com" });

// 1. Request: adiciona header de rastreio e query param padrão
const traceId = easyApi.interceptors.request.use((config) => {
  config.headers["x-request-id"] = crypto.randomUUID();
  config.params = { ...config.params, locale: "pt-BR" };
  return config;
});

// 2. Response: inspeciona ou transforma a resposta
easyApi.interceptors.response.use((data, ctx) => {
  console.log(\`Status \${ctx.status} em \${ctx.config.url}\`);
  return data;
});

// 3. Error: log centralizado sem engolir a exceção
easyApi.interceptors.error.use((error, ctx) => {
  if (error instanceof ApiError) {
    console.error(\`[HTTP \${error.status}] \${ctx.config.url}:\`, error.detail);
  }
});

// Controle dinâmico
easyApi.interceptors.request.disable(traceId);
easyApi.interceptors.request.enable(traceId);
easyApi.interceptors.request.eject(traceId);`}
      />

      <HeadingAnchor id="erros-retry">Recuperação e retry</HeadingAnchor>
      <p>
        Em <InlineCode>interceptors.error</InlineCode>, o comportamento depende do
        retorno do handler:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Retornar <InlineCode>undefined</InlineCode> mantém a propagação do erro
          original para o chamador.
        </li>
        <li>
          Retornar um valor definido (ou o resultado de{" "}
          <InlineCode>context.retry()</InlineCode>) recupera o fluxo normalmente.
        </li>
        <li>Lançar outro erro substitui o erro propagado.</li>
      </ul>
      <Callout tone="tip">
        Você também pode criar registros avulsos com{" "}
        <InlineCode>createInterceptors()</InlineCode> e passá-los em{" "}
        <InlineCode>options.interceptors</InlineCode> ao chamar{" "}
        <InlineCode>request()</InlineCode> diretamente.
      </Callout>
    </DocArticle>
  );
}
