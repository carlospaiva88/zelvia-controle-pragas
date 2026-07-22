import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",

  description:
    "Informações sobre o tratamento de dados na landing page demonstrativa da Zelvia Controle de Pragas.",

  alternates: {
    canonical: "/politica-de-privacidade",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main className="legal-page" id="conteudo-principal">
        <section className="legal-page__hero">
          <Container>
            <span>Documento informativo</span>

            <h1>Política de Privacidade</h1>

            <p>
              Esta política descreve o funcionamento da página demonstrativa
              da Zelvia e o direcionamento das solicitações para o WhatsApp.
            </p>
          </Container>
        </section>

        <section className="legal-page__content">
          <Container className="legal-page__layout">
            <aside>
              <span>Versão demonstrativa</span>

              <p>
                Este texto deve ser adaptado e revisado antes da implantação
                para uma empresa real.
              </p>
            </aside>

            <article>
              <section>
                <h2>1. Sobre este projeto</h2>

                <p>{siteConfig.legalNotice}</p>

                <p>
                  Os nomes, contatos, horários e informações empresariais
                  apresentados possuem finalidade exclusivamente
                  demonstrativa.
                </p>
              </section>

              <section>
                <h2>2. Informações preenchidas no formulário</h2>

                <p>
                  O formulário solicita nome, telefone, localização, tipo de
                  imóvel, situação observada e período preferencial de contato.
                </p>

                <p>
                  Na versão atual, essas informações não são enviadas para um
                  banco de dados do site. Elas são utilizadas no navegador para
                  preparar uma mensagem que o próprio visitante poderá enviar
                  pelo WhatsApp.
                </p>
              </section>

              <section>
                <h2>3. WhatsApp</h2>

                <p>
                  Ao utilizar os botões de contato, o visitante será
                  direcionado ao WhatsApp. A partir desse momento, o tratamento
                  das informações também estará sujeito às regras e políticas
                  da plataforma utilizada.
                </p>
              </section>

              <section>
                <h2>4. Dados técnicos</h2>

                <p>
                  A infraestrutura de hospedagem poderá registrar informações
                  técnicas necessárias ao funcionamento e à segurança, como
                  endereço IP, navegador, dispositivo, horários de acesso e
                  registros de falha.
                </p>
              </section>

              <section>
                <h2>5. Finalidade</h2>

                <p>
                  Em uma implantação real, as informações deverão ser
                  utilizadas apenas para responder solicitações, organizar
                  avaliações, preparar orçamentos e executar os serviços
                  contratados.
                </p>
              </section>

              <section>
                <h2>6. Segurança</h2>

                <p>
                  A empresa responsável pela operação real deverá limitar os
                  acessos, proteger suas contas, utilizar apenas os dados
                  necessários e manter controles compatíveis com sua atividade.
                </p>
              </section>

              <section>
                <h2>7. Direitos e contato</h2>

                <p>
                  Em uma operação comercial real, o cliente deverá informar o
                  canal responsável por solicitações relacionadas a acesso,
                  correção, eliminação e demais direitos aplicáveis.
                </p>
              </section>

              <section>
                <h2>8. Atualizações</h2>

                <p>
                  Esta política poderá ser atualizada quando houver mudança no
                  formulário, na infraestrutura, nas integrações ou na forma de
                  tratamento das informações.
                </p>
              </section>
            </article>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}