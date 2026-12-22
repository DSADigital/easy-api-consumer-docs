import { DocArticle } from "@/components/organisms/DocArticle";
import { CodeBlock } from "@/components/molecules/CodeBlock";
import { Callout } from "@/components/molecules/Callout";
import { HeadingAnchor } from "@/components/atoms/HeadingAnchor";
import { InlineCode } from "@/components/atoms/InlineCode";

export function DevicePage() {
  return (
    <DocArticle
      title="Dispositivo"
      description="Utilitários opt-in enriquecem a request com tipo de sistema, plataforma e IP público."
      toc={[
        { id: "tipo", title: "Device type" },
        { id: "plataforma", title: "Device platform" },
        { id: "ip", title: "IP address" },
      ]}
    >
      <HeadingAnchor id="tipo">Device type</HeadingAnchor>
      <p>
        <InlineCode>getDeviceType()</InlineCode> lê <InlineCode>navigator.userAgent</InlineCode>{" "}
        e devolve um de (em ambientes sem <InlineCode>navigator</InlineCode>, retorna{" "}
        <InlineCode>&quot;unknown&quot;</InlineCode>):
      </p>
      <CodeBlock
        code={`export type DeviceType =
  | "android"
  | "ios"
  | "windows"
  | "macos"
  | "linux"
  | "unknown";`}
      />
      <p>
        Com <InlineCode>includesDeviceType: true</InlineCode>, o valor vai no header{" "}
        <InlineCode>device-type</InlineCode>.
      </p>

      <HeadingAnchor id="plataforma">Device platform</HeadingAnchor>
      <p>
        <InlineCode>getDevicePlatform()</InlineCode> classifica o dispositivo em{" "}
        <InlineCode>Phone</InlineCode>, <InlineCode>Tablet</InlineCode> ou{" "}
        <InlineCode>Desktop</InlineCode> (padrão <InlineCode>Desktop</InlineCode>{" "}
        em SSR/Node.js):
      </p>
      <CodeBlock
        code={`export type DevicePlatform = "Phone" | "Tablet" | "Desktop";`}
      />
      <p>
        A partir da 1.4.1, o header <InlineCode>device-platform</InlineCode> é{" "}
        <strong className="text-guide-text">opt-in</strong>: ative passando{" "}
        <InlineCode>includesDevicePlatform: true</InlineCode> nas opções da
        request.
      </p>

      <HeadingAnchor id="ip">IP address</HeadingAnchor>
      <p>
        <InlineCode>getDeviceIpAddress()</InlineCode> consulta{" "}
        <InlineCode>https://api.ipify.org/?format=json</InlineCode> com timeout de
        5 segundos. Só devolve o valor se ele passar na regex de IPv4 ou IPv6. Em
        timeout, status diferente de 200, formato inválido ou falha de rede, retorna{" "}
        <InlineCode>::1</InlineCode> e não propaga lixo no header.
      </p>
      <CodeBlock
        code={`api.post("/auth/login", body, {
  auth: false,
  includesDeviceType: true,
  includesDeviceIpAddress: true,
});`}
      />
      <Callout tone="warn">
        Resolver o IP depende de uma API externa e só funciona no browser. Em
        SSR ou ambientes sem rede, não ative <InlineCode>includesDeviceIpAddress</InlineCode>.
      </Callout>
    </DocArticle>
  );
}
