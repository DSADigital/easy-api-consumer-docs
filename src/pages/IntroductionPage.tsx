import { DocArticle } from "@/components/organisms/DocArticle";
import { FeatureCard } from "@/components/molecules/FeatureCard";
import { ExternalLink } from "@/components/atoms/ExternalLink";
import { InlineCode } from "@/components/atoms/InlineCode";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { AUTHOR_URL, NPM_URL, PACKAGE_VERSION } from "@/lib/constants";

export function IntroductionPage() {
  return (
    <DocArticle
      title="Introdução"
      showGithub
      description="Se você está lendo isto, provavelmente quer consumir APIs HTTP com TypeScript sem repetir configuração, autenticação e transformação de payload em cada request. Este guia cobre o easy-api-consumer do zero até uma camada de endpoints reutilizável."
      toc={[
        { id: "o-que-voce-vai-aprender", title: "O que você vai aprender" },
        { id: "antes-de-comecar", title: "Antes de começar" },
      ]}
    >
      <p>
        O <InlineCode>easy-api-consumer</InlineCode> é uma biblioteca Node.js / browser
        para requests HTTP, interceptors, refresh token automático, gestão de token Bearer,
        headers de dispositivo, cache opcional no <InlineCode>sessionStorage</InlineCode>{" "}
        e uma API tipada que você organiza por domínio — login, perfil, recursos — sem duplicar{" "}
        <InlineCode>fetch</InlineCode>.
      </p>

      <HeadingAnchor id="o-que-voce-vai-aprender">O que você vai aprender</HeadingAnchor>
      <ul className="list-disc space-y-2 pl-5">
        <li>Como instalar e inicializar o cliente com <InlineCode>baseURL</InlineCode> e <InlineCode>auth</InlineCode>;</li>
        <li>Como agrupar endpoints em objetos reutilizáveis com query <InlineCode>params</InlineCode>;</li>
        <li>Como registrar interceptors de <InlineCode>request</InlineCode>, <InlineCode>response</InlineCode> e <InlineCode>error</InlineCode>;</li>
        <li>Como configurar refresh token automático e storage customizado (<InlineCode>ITokenStorage</InlineCode>);</li>
        <li>Como ativar headers opt-in de dispositivo e versão da biblioteca;</li>
        <li>Como cachear respostas JSON na aba com invalidação automática em mutações;</li>
        <li>Como tratar <InlineCode>401</InlineCode>, timeouts e <InlineCode>ApiError</InlineCode>.</li>
      </ul>

      <HeadingAnchor id="antes-de-comecar">Antes de começar</HeadingAnchor>
      <p>
        Você precisa de TypeScript (ou JavaScript moderno) e de um runtime com{" "}
        <InlineCode>fetch</InlineCode> — browsers atuais ou Node 18+ (incluindo ESM nativo).
        Por padrão, os tokens ficam em <InlineCode>localStorage</InlineCode> no browser e o
        cache em <InlineCode>sessionStorage</InlineCode>, mas você pode fornecer um{" "}
        <InlineCode>ITokenStorage</InlineCode> próprio para Node.js, SSR ou mobile.
      </p>
      <p>
        O pacote está publicado no{" "}
        <ExternalLink href={NPM_URL}>npm</ExternalLink> e o código-fonte no GitHub.
        Autor:{" "}
        <ExternalLink href={AUTHOR_URL}>yLorde</ExternalLink>.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <FeatureCard title="Instalação" href="/installation">
          Adicione o pacote com npm, yarn ou pnpm em um único comando.
        </FeatureCard>
        <FeatureCard title="Início rápido" href="/getting-started">
          Configure o client, declare endpoints e faça o primeiro login.
        </FeatureCard>
        <FeatureCard title="Interceptors" href="/interceptors">
          Pipeline FIFO de request, response e error com enable, disable e eject.
        </FeatureCard>
        <FeatureCard title="Autenticação" href="/authentication">
          Bearer token, refresh automático com fila única e ITokenStorage customizado.
        </FeatureCard>
        <FeatureCard title="Cache" href="/cache">
          Respostas JSON no sessionStorage, com validade e invalidação em mutações.
        </FeatureCard>
        <FeatureCard title={`Versão ${PACKAGE_VERSION}`} href="/changelog">
          Interceptors, refresh token automático, headers opt-in e compatibilidade Node.js.
        </FeatureCard>
        <FeatureCard title="API Reference" href="/api-reference">
          Superfície completa da classe, opções e utilitários.
        </FeatureCard>
      </div>
    </DocArticle>
  );
}
