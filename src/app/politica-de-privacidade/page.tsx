import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { COMPANY, PRIVACY_UPDATED_AT, SITE, SUPPORT } from "@/content/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como o Encarte Oferta coleta, usa, compartilha, armazena e protege dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
  alternates: { canonical: "/politica-de-privacidade" },
};

const Email = () => <a href={`mailto:${SUPPORT.email}`}>{SUPPORT.email}</a>;

const controllerId = [COMPANY.legalName, COMPANY.cnpj && `inscrita no CNPJ sob o nº ${COMPANY.cnpj}`, COMPANY.address && `com sede em ${COMPANY.address}`]
  .filter(Boolean)
  .join(", ");

const sections: LegalSection[] = [
  {
    id: "controlador",
    title: "Quem é o controlador dos dados",
    content: (
      <>
        <p>
          O {SITE.name} é operado por <strong>{controllerId}</strong> (“nós”), que atua como <strong>controladora</strong> dos
          dados pessoais tratados para o funcionamento da plataforma, nos termos da Lei nº 13.709/2018 (Lei Geral de
          Proteção de Dados Pessoais, “LGPD”).
        </p>
        <p>
          Para qualquer assunto relacionado a esta Política ou aos seus dados pessoais, inclusive para falar com o
          encarregado pelo tratamento de dados pessoais, utilize o canal <Email />.
        </p>
      </>
    ),
  },
  {
    id: "abrangencia",
    title: "A quem esta Política se aplica",
    content: (
      <>
        <p>Esta Política se aplica ao tratamento de dados pessoais de:</p>
        <ul>
          <li>
            <strong>Usuários da plataforma</strong>: o administrador e os demais usuários cadastrados por uma empresa cliente;
          </li>
          <li>
            <strong>Representantes das empresas clientes</strong>, cujos dados de contato constam no cadastro da empresa;
          </li>
          <li>
            <strong>Pessoas atendidas pelo WhatsApp</strong>: quem pede um encarte de demonstração, o representante legal
            que contrata o serviço e os usuários atendidos depois da contratação;
          </li>
          <li>
            <strong>Visitantes</strong> deste site e pessoas que entram em contato conosco pelo WhatsApp ou por e-mail.
          </li>
        </ul>
        <p>
          O {SITE.name} é uma ferramenta voltada a empresas (pessoas jurídicas com CNPJ ativo). Os dados que a própria
          empresa cliente insere nos encartes, como preços, produtos, endereço e contatos da loja, são informações
          comerciais da empresa.
        </p>
      </>
    ),
  },
  {
    id: "dados-coletados",
    title: "Quais dados coletamos",
    content: (
      <>
        <h3>3.1. Cadastro da empresa</h3>
        <p>
          Razão social, nome fantasia, CNPJ, e-mail, WhatsApp, endereço (logradouro, número, bairro, cidade e UF) e ramo
          de atividade. O CNPJ é validado e consultado em bases públicas para confirmar que está ativo na Receita Federal.
        </p>

        <h3>3.2. Cadastro dos usuários</h3>
        <ul>
          <li>Nome, e-mail, WhatsApp e CPF;</li>
          <li>
            Senha, que <strong>nunca é armazenada em texto aberto</strong>: guardamos apenas o seu resumo criptográfico
            (hash);
          </li>
          <li>Foto de perfil, se você optar por enviar uma;</li>
          <li>Perfil de acesso (administrador ou usuário) e a empresa à qual o usuário pertence.</li>
        </ul>

        <h3>3.3. Configuração do encarte e conteúdo</h3>
        <ul>
          <li>
            Logo, slogan, cores, telefone, legenda do telefone, WhatsApp, endereço, site, perfis de Facebook, Instagram e
            TikTok e formas de pagamento aceitas, exibidos no rodapé dos encartes e dos vídeos;
          </li>
          <li>Produtos personalizados e suas fotos, encartes, temas, vídeos, legendas de publicação e agendamentos.</li>
        </ul>

        <h3>3.4. Conexões com redes sociais</h3>
        <p>
          Quando você conecta uma conta do Facebook ou do Instagram, recebemos da Meta o identificador e o nome da página
          ou do perfil, o nome de usuário do Instagram, as permissões concedidas e os tokens de acesso necessários para
          publicar em seu nome. <strong>Não temos acesso à sua senha dessas redes.</strong>
        </p>

        <h3>3.5. Dados técnicos e de uso</h3>
        <ul>
          <li>
            Registros técnicos das requisições feitas à plataforma (data e hora, método, rota acessada, resultado e tempo de
            resposta);
          </li>
          <li>Histórico de consumo de créditos do plano;</li>
          <li>Códigos de recuperação de senha solicitados;</li>
          <li>
            Os dados enviados à Meta pelo Facebook Pixel (Meta Pixel), descritos na seção “Cookies e armazenamento local”.
          </li>
        </ul>

        <h3>3.6. Atendimento</h3>
        <p>As mensagens e informações que você nos envia pelo WhatsApp ou por e-mail.</p>

        <h3>3.7. Demonstração e contratação pelo WhatsApp</h3>
        <ul>
          <li>
            As mensagens trocadas com o nosso atendimento, inclusive textos, áudios, fotos e listas de ofertas, e as
            respostas dos formulários abertos dentro do WhatsApp (WhatsApp Flows);
          </li>
          <li>
            Dados da empresa (CNPJ, nome fantasia, endereço e atividade econômica, consultados na Receita Federal) e do
            representante legal: nome, CPF, e-mail, WhatsApp e cargo;
          </li>
          <li>A logo da loja enviada para o encarte de demonstração;</li>
          <li>
            O contrato e os registros da assinatura eletrônica gerados pela SignWell, como data, hora, endereço IP e o
            e-mail de quem assinou;
          </li>
          <li>O consentimento com esta Política e a escolha de receber mensagens pelo WhatsApp.</li>
        </ul>

        <div className="callout">
          <p>
            <strong>Não coletamos dados de cartão de crédito</strong> dentro da plataforma. Também não usamos este site para
            coletar dados sensíveis (art. 5º, II, da LGPD).
          </p>
        </div>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Para que usamos os dados e com qual base legal",
    content: (
      <table>
        <thead>
          <tr>
            <th>Finalidade</th>
            <th>Base legal (LGPD)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Criar e manter a conta da empresa e dos usuários, autenticar o acesso e controlar permissões</td>
            <td>Execução de contrato (art. 7º, V)</td>
          </tr>
          <tr>
            <td>Gerar encartes, temas com IA, vídeos narrados e aplicar a identidade da loja nas artes</td>
            <td>Execução de contrato (art. 7º, V)</td>
          </tr>
          <tr>
            <td>Publicar e agendar conteúdo nas contas de redes sociais que você conectar</td>
            <td>Execução de contrato, a seu pedido (art. 7º, V)</td>
          </tr>
          <tr>
            <td>Validar o CNPJ e identificar os usuários pelo CPF, prevenindo cadastros indevidos e fraudes</td>
            <td>Legítimo interesse (art. 7º, IX) e execução de contrato (art. 7º, V)</td>
          </tr>
          <tr>
            <td>
              Atender pelo WhatsApp, gerar o encarte de demonstração e preparar a contratação (verificar o CNPJ, a
              elegibilidade e os dados do representante legal)
            </td>
            <td>Procedimentos preliminares a contrato, a seu pedido (art. 7º, V)</td>
          </tr>
          <tr>
            <td>Emitir o contrato, colher a assinatura eletrônica e guardar o contrato assinado</td>
            <td>
              Execução de contrato (art. 7º, V), cumprimento de obrigação legal (art. 7º, II) e exercício regular de
              direitos (art. 7º, VI)
            </td>
          </tr>
          <tr>
            <td>Ler as listas de ofertas e responder às mensagens com um assistente virtual de inteligência artificial</td>
            <td>Execução de contrato e procedimentos preliminares (art. 7º, V)</td>
          </tr>
          <tr>
            <td>Enviar mensagens de serviço pelo WhatsApp, como encartes prontos, avisos de pagamento e de publicação</td>
            <td>Execução de contrato (art. 7º, V), com o seu aceite para receber mensagens</td>
          </tr>
          <tr>
            <td>Controlar os créditos mensais do plano</td>
            <td>Execução de contrato (art. 7º, V)</td>
          </tr>
          <tr>
            <td>Enviar e-mails de serviço, como o código de recuperação de senha</td>
            <td>Execução de contrato (art. 7º, V)</td>
          </tr>
          <tr>
            <td>Prestar suporte e responder às suas solicitações</td>
            <td>Execução de contrato (art. 7º, V) e legítimo interesse (art. 7º, IX)</td>
          </tr>
          <tr>
            <td>Manter registros técnicos, garantir a segurança e investigar falhas</td>
            <td>Cumprimento de obrigação legal (art. 7º, II; Marco Civil da Internet, art. 15) e legítimo interesse (art. 7º, IX)</td>
          </tr>
          <tr>
            <td>Medir as ações dos usuários neste site e o resultado dos nossos anúncios no Facebook e no Instagram, e direcioná-los a quem visitou o site</td>
            <td>Legítimo interesse (art. 7º, IX)</td>
          </tr>
          <tr>
            <td>Defender nossos direitos em processos judiciais, administrativos ou arbitrais</td>
            <td>Exercício regular de direitos (art. 7º, VI)</td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    id: "compartilhamento",
    title: "Com quem compartilhamos",
    content: (
      <>
        <p>
          <strong>Não vendemos dados pessoais.</strong> Compartilhamos apenas o necessário com fornecedores que nos ajudam a
          prestar o serviço, na qualidade de operadores ou de controladores independentes:
        </p>
        <table>
          <thead>
            <tr>
              <th>Fornecedor</th>
              <th>Para quê</th>
              <th>O que recebe</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cloudflare (R2)</td>
              <td>Armazenamento de imagens e vídeos</td>
              <td>Logos, fotos de perfil e de produtos, encartes, temas e vídeos gerados</td>
            </tr>
            <tr>
              <td>OpenAI</td>
              <td>Geração de temas com IA, leitura das listas de ofertas e o assistente virtual do WhatsApp</td>
              <td>
                Nos temas, título, cores, categoria e ramo de atividade, sem dados pessoais. No atendimento pelo WhatsApp,
                o conteúdo das mensagens, das fotos e das listas de ofertas, com o nome e o WhatsApp de quem escreve
              </td>
            </tr>
            <tr>
              <td>ElevenLabs</td>
              <td>Narração dos vídeos em português</td>
              <td>Nomes, preços e parcelamento dos produtos e, quando exibidos no encarte, slogan e endereço da loja</td>
            </tr>
            <tr>
              <td>Oracle Cloud (região São Paulo)</td>
              <td>Renderização dos vídeos</td>
              <td>Dados do encarte, incluindo produtos, preços, dados do rodapé e logo</td>
            </tr>
            <tr>
              <td>Meta Platforms (Facebook e Instagram)</td>
              <td>Publicação e agendamento, quando você conecta uma conta</td>
              <td>A mídia, a legenda e o canal escolhidos para cada publicação</td>
            </tr>
            <tr>
              <td>Meta Platforms (Facebook Pixel)</td>
              <td>Medição das ações no site e dos anúncios, e direcionamento de anúncios, a menos que você recuse</td>
              <td>
                Endereço das páginas visitadas, endereço IP, dados do navegador, identificadores dos cookies e os eventos de
                conversão, com o plano e o valor da compra
              </td>
            </tr>
            <tr>
              <td>Meta Platforms (WhatsApp Business Platform)</td>
              <td>Troca de mensagens com o nosso atendimento e os formulários do WhatsApp (WhatsApp Flows)</td>
              <td>As mensagens, as mídias e as respostas dos formulários, com o número de WhatsApp de quem escreve</td>
            </tr>
            <tr>
              <td>SignWell</td>
              <td>Assinatura eletrônica do contrato de prestação de serviços</td>
              <td>
                O contrato, com os dados da empresa e do representante legal (nome, CPF, e-mail e cargo), e os registros da
                assinatura
              </td>
            </tr>
            <tr>
              <td>Stripe</td>
              <td>Processamento dos pagamentos das assinaturas</td>
              <td>
                O e-mail e os dados da empresa para a cobrança. Os dados do cartão são informados diretamente ao Stripe e
                não passam por nós
              </td>
            </tr>
            <tr>
              <td>n8n</td>
              <td>Automação do atendimento pelo WhatsApp, em servidor contratado por nós</td>
              <td>As mensagens do atendimento e os dados necessários para executar cada etapa do cadastro e dos encartes</td>
            </tr>
            <tr>
              <td>ReceitaWS e BrasilAPI</td>
              <td>Consulta e validação do CNPJ</td>
              <td>O número do CNPJ informado no cadastro</td>
            </tr>
            <tr>
              <td>Resend</td>
              <td>Envio de e-mails de serviço</td>
              <td>Nome e e-mail do destinatário e o conteúdo da mensagem</td>
            </tr>
          </tbody>
        </table>
        <p>
          Também usamos provedores de infraestrutura (hospedagem, banco de dados e filas de processamento) que armazenam
          os dados em nosso nome. Poderemos compartilhar dados com autoridades públicas quando houver obrigação legal ou
          ordem judicial, e com eventual sucessor em caso de reorganização societária, mantidas as garantias desta
          Política.
        </p>
      </>
    ),
  },
  {
    id: "transferencia-internacional",
    title: "Transferência internacional",
    content: (
      <p>
        Alguns fornecedores listados acima, como OpenAI, ElevenLabs, Cloudflare, Resend, Meta, SignWell e Stripe, podem processar dados em
        servidores fora do Brasil. Nesses casos, a transferência ocorre para a execução do contrato com você ou, no caso
        do Facebook Pixel, para as finalidades descritas na seção “Cookies e armazenamento local”, e com base nos
        mecanismos previstos no art. 33 da LGPD, como cláusulas contratuais e garantias de proteção oferecidas por esses
        fornecedores.
      </p>
    ),
  },
  {
    id: "arquivos-publicos",
    title: "Imagens e vídeos acessíveis por link",
    content: (
      <>
        <div className="callout">
          <p>
            Para que possam ser publicados nas redes sociais e exibidos no navegador, os arquivos de imagem e vídeo da
            plataforma (logos, fotos de perfil e de produtos, encartes, temas e vídeos) ficam hospedados em{" "}
            <strong>endereços públicos</strong>: qualquer pessoa que tenha o link exato consegue abri-los.
          </p>
        </div>
        <p>
          Os links não são divulgados por nós nem listados publicamente, mas recomendamos que você não envie para a
          plataforma imagens com informações confidenciais ou dados pessoais de terceiros. Os encartes são peças de
          divulgação, feitas para serem vistas pelo público.
        </p>
      </>
    ),
  },
  {
    id: "retencao",
    title: "Por quanto tempo guardamos os dados",
    content: (
      <>
        <ul>
          <li>
            <strong>Dados da conta e conteúdo</strong>: enquanto a empresa cliente mantiver a conta ativa.
          </li>
          <li>
            <strong>Exclusões feitas na plataforma</strong>: quando você exclui um usuário, produto, encarte, tema, vídeo ou
            conexão, o registro é desativado e deixa de aparecer imediatamente. Ele pode ser mantido por um período para
            permitir a recuperação de exclusões acidentais, a pedido, e para as finalidades do art. 16 da LGPD.
          </li>
          <li>
            <strong>Eliminação definitiva</strong>: pode ser solicitada a qualquer momento pelo WhatsApp do suporte, conforme
            a página <Link href="/meus-dados">Meus Dados</Link>, e será realizada ressalvadas as hipóteses
            legais de conservação.
          </li>
          <li>
            <strong>Mensagens recebidas pelo WhatsApp</strong>: o registro técnico de cada mensagem recebida é apagado
            em 30 dias. O histórico da conversa fica no WhatsApp e no nosso atendimento enquanto for necessário para
            prestar o serviço.
          </li>
          <li>
            <strong>Logo enviada para a demonstração</strong>: apagada quando passa para a configuração da loja
            contratante, quando o atendimento é cancelado ou 30 dias depois da demonstração, se o contrato não for
            assinado.
          </li>
          <li>
            <strong>Contratos assinados</strong>: guardados durante a vigência do contrato e, depois, pelo prazo
            prescricional aplicável, para o cumprimento de obrigações legais e a defesa de direitos.
          </li>
          <li>
            <strong>Registros de acesso</strong>: mantidos pelo prazo mínimo de 6 meses exigido pelo Marco Civil da Internet
            (Lei nº 12.965/2014, art. 15).
          </li>
          <li>
            <strong>Códigos de recuperação de senha</strong>: valem por 10 minutos e só podem ser usados uma vez.
          </li>
          <li>
            <strong>Sessões</strong>: o acesso à plataforma expira em 15 dias, e depois disso é preciso fazer login de novo.
          </li>
          <li>
            <strong>Dados enviados pelo Facebook Pixel</strong>: guardados pela Meta, conforme a política de privacidade dela.
          </li>
          <li>
            <strong>Dados necessários ao cumprimento de obrigações legais ou à defesa de direitos</strong>: pelo prazo
            prescricional ou legal aplicável.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "redes-sociais",
    title: "Conexões com Facebook e Instagram",
    content: (
      <>
        <p>
          A conexão é opcional e só é necessária para agendar publicações. Ao conectar, você autoriza, na página da própria
          Meta, as permissões usadas para listar suas páginas e contas comerciais e publicar conteúdo nelas. Usamos esse
          acesso <strong>apenas para publicar o que você agendar</strong> na plataforma.
        </p>
        <p>
          Os tokens de acesso são armazenados de forma criptografada (AES-256-GCM). Você pode desconectar uma conta a
          qualquer momento em <em>Configurações → Conexões</em> ou remover o aplicativo nas configurações da sua conta do
          Facebook. Nos dois casos a conexão deixa de ser usada. Para solicitar a eliminação dos dados da conexão, siga as
          instruções da página <Link href="/meus-dados">Meus Dados</Link>.
        </p>
        <p>O uso dessas redes também está sujeito aos termos e à política de privacidade da Meta.</p>
      </>
    ),
  },
  {
    id: "assistente-virtual",
    title: "Atendimento com inteligência artificial",
    content: (
      <>
        <p>
          O atendimento pelo WhatsApp é conduzido por um assistente virtual de inteligência artificial, acompanhado pela
          nossa equipe. Ele lê as mensagens e as listas de ofertas para montar os encartes e responder às dúvidas, mas
          nada é publicado nas suas redes sem a sua aprovação.
        </p>
        <p>
          A verificação de elegibilidade para a contratação pelo WhatsApp é automática e usa só os dados públicos do CNPJ
          na Receita Federal (atividade econômica e estado). Você pode pedir a qualquer momento para falar com uma pessoa
          da nossa equipe e pedir a revisão de qualquer decisão tomada de forma automatizada (art. 20 da LGPD).
        </p>
      </>
    ),
  },
  {
    id: "seguranca",
    title: "Como protegemos os dados",
    content: (
      <>
        <p>Adotamos medidas técnicas e administrativas compatíveis com a natureza dos dados tratados, entre elas:</p>
        <ul>
          <li>Senhas armazenadas apenas como hash criptográfico;</li>
          <li>Tokens de redes sociais criptografados;</li>
          <li>Comunicação protegida por HTTPS e cabeçalhos de segurança;</li>
          <li>Controle de acesso por perfil (administrador e usuário);</li>
          <li>Expiração das sessões e dos códigos de recuperação de senha.</li>
        </ul>
        <p>
          Nenhum sistema é totalmente imune a incidentes. Se ocorrer um incidente de segurança que possa acarretar risco
          ou dano relevante, comunicaremos os titulares afetados e a Autoridade Nacional de Proteção de Dados (ANPD), nos
          termos do art. 48 da LGPD. Você também é responsável por manter sua senha em sigilo e não compartilhar seu
          acesso.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies e armazenamento local",
    content: (
      <>
        <h3>Cookies de publicidade</h3>
        <p>
          Neste site, usamos o Facebook Pixel (Meta Pixel), da Meta Platforms, para medir as ações dos usuários e o resultado
          dos nossos anúncios no Facebook e no Instagram, e para direcioná-los a quem visitou o site.{" "}
          <strong>O Pixel é ativado quando você acessa o site, a menos que você o recuse</strong>, com base no nosso legítimo
          interesse em medir e divulgar o nosso serviço (art. 7º, IX, da LGPD).
        </p>
        <p>
          O Pixel grava o cookie _fbp e, se você chegou por um anúncio, o cookie _fbc. Ele envia à Meta o
          endereço das páginas visitadas, o endereço IP, dados do navegador e os identificadores desses cookies. Também
          informa quando você clica para falar com a nossa equipe pelo WhatsApp, inicia o pagamento, conclui a compra (com o
          plano e o valor) ou conclui o cadastro.
        </p>
        <p>
          O que você digita nos formulários não é enviado à Meta. Nas páginas de retorno do pagamento e na página de
          assinatura do contrato, o script do Pixel não é carregado: enviamos apenas o aviso de compra ou de cadastro
          concluído, sem o identificador do pagamento nem o link do contrato.
        </p>
        <p>
          Para recusar, clique em <strong>Não permitir</strong> no aviso de cookies. A partir daí, o Pixel deixa de enviar
          dados neste navegador e os cookies dele são apagados. A recusa não alcança o que foi enviado antes dela, como o
          registro da página em que você chegou ao site. Se você já fechou o aviso, apague os dados de navegação deste site
          para que ele apareça de novo. Apagar esses dados também desfaz uma recusa anterior.
        </p>
        <p>
          Você também pode bloquear cookies e rastreadores nas configurações do navegador, ajustar suas preferências de
          anúncios na sua conta da Meta e exercer seus direitos, inclusive o de oposição, pelos canais indicados na seção
          “Seus direitos como titular”.
        </p>

        <h3>Armazenamento local</h3>
        <p>
          A plataforma usa o <strong>armazenamento local do navegador</strong> (localStorage) para:
        </p>
        <ul>
          <li>Manter você conectado durante a sessão;</li>
          <li>Guardar o rascunho do encarte em edição;</li>
          <li>Lembrar preferências de interface, como o tema claro ou escuro e o menu recolhido;</li>
          <li>Guardar a sua resposta ao aviso sobre cookies.</li>
        </ul>
        <p>
          Esses dados ficam no seu dispositivo e são essenciais ao funcionamento do serviço. Você pode apagá-los limpando os
          dados de navegação, o que encerrará sua sessão.
        </p>
      </>
    ),
  },
  {
    id: "direitos",
    title: "Seus direitos como titular",
    content: (
      <>
        <p>Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento:</p>
        <ul>
          <li>A confirmação da existência de tratamento e o acesso aos seus dados;</li>
          <li>A correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>A anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desconformidade;</li>
          <li>A portabilidade dos dados a outro fornecedor, observados os segredos comercial e industrial;</li>
          <li>A eliminação dos dados tratados com base no consentimento, quando for o caso;</li>
          <li>A oposição a tratamento feito sem consentimento, em caso de descumprimento da LGPD (art. 18, § 2º);</li>
          <li>A informação sobre com quem compartilhamos seus dados;</li>
          <li>A revisão de decisões tomadas unicamente com base em tratamento automatizado.</li>
        </ul>
        <p>
          Muitos dados podem ser corrigidos diretamente na plataforma, na tela do seu perfil. Para os demais pedidos,
          escreva para <Email /> a partir do e-mail cadastrado. Poderemos solicitar informações para confirmar sua
          identidade. Responderemos em até 15 dias, e você também pode apresentar reclamação à ANPD.
        </p>
        <p>
          Se você é usuário cadastrado por uma empresa cliente, alguns pedidos, como a exclusão do seu acesso, também podem
          ser feitos ao administrador da sua empresa.
        </p>
      </>
    ),
  },
  {
    id: "responsabilidades-cliente",
    title: "Responsabilidades da empresa cliente",
    content: (
      <p>
        O administrador da empresa cliente é quem cadastra os demais usuários (nome, e-mail, WhatsApp e CPF). A empresa
        cliente deve informar esses colaboradores sobre o cadastro e esta Política, e inserir na plataforma apenas dados e
        imagens que tenha o direito de usar.
      </p>
    ),
  },
  {
    id: "menores",
    title: "Crianças e adolescentes",
    content: (
      <p>
        A plataforma é destinada a empresas e a pessoas maiores de 18 anos que as representem. Não coletamos
        intencionalmente dados de crianças ou adolescentes. Se identificarmos esse tipo de cadastro, os dados serão
        eliminados.
      </p>
    ),
  },
  {
    id: "alteracoes",
    title: "Alterações desta Política",
    content: (
      <p>
        Podemos atualizar esta Política para refletir mudanças no serviço ou na legislação. A data da última atualização
        fica no topo da página. Em caso de mudança relevante, avisaremos pelos canais cadastrados ou dentro da plataforma.
      </p>
    ),
  },
  {
    id: "contato",
    title: "Fale conosco",
    content: (
      <>
        <p>Dúvidas, pedidos e reclamações sobre privacidade e proteção de dados:</p>
        <ul>
          <li>
            E-mail do encarregado: <Email />
          </li>
          <li>
            WhatsApp: {SUPPORT.whatsappLabel} ({SUPPORT.whatsappHours.toLowerCase()})
          </li>
        </ul>
        <p>
          Veja também os <Link href="/termos-de-uso">Termos de Uso</Link> do {SITE.name}.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Privacidade e LGPD"
      title="Política de Privacidade"
      related={{ href: "/termos-de-uso", label: "Termos de Uso" }}
      updatedAt={PRIVACY_UPDATED_AT}
      intro={
        <p>
          Esta Política explica, de forma clara, quais dados pessoais o {SITE.name} trata, para quê, com quem compartilha,
          por quanto tempo guarda e como você pode exercer seus direitos, em conformidade com a Lei Geral de Proteção de
          Dados Pessoais (Lei nº 13.709/2018).
        </p>
      }
      sections={sections}
    />
  );
}
