# Colocar o ConviPlay no ar na Hostinger

Feito para o plano **Business**. O ConviPlay foi instalado assim em https://conviplay.com.br em 26/12/2026. O site, o servidor e as músicas vão juntos em um arquivo só: `hospedagem/conviplay.zip`.

A pasta `hospedagem` tem dois arquivos:

- **conviplay.zip**: o sistema pronto. Não tem senhas dentro.
- **variaveis.env**: as configurações para você preencher. **Não envie este arquivo a ninguém.**

Os nomes dos botões no painel podem variar um pouco.

## 1. Criar o banco de dados

1. No hPanel, abra **Sites → Gerenciar → Bancos de dados → Gerenciamento**.
2. Crie um banco novo. Escolha um nome, um usuário e uma senha forte.
3. Anote os três **como aparecem no painel**, com o começo que a Hostinger coloca (por exemplo, `u123456_convites`).

Não precisa criar tabelas: o sistema cria sozinho na primeira vez que liga.

## 2. Preencher o arquivo variaveis.env

Abra no Bloco de Notas (ou outro editor de texto) e preencha:

| Nome | O que colocar |
|---|---|
| `BASE_URL` | O endereço do site, com `https://` e sem barra no fim |
| `DB_NAME` | O nome do banco |
| `DB_USER` | O usuário do banco |
| `DB_PASSWORD` | A senha do banco |
| `MERCADOPAGO_ACCESS_TOKEN` | O Access Token de produção do Mercado Pago (veja o passo 5) |
| `PAYMENT_PROVIDER` | Quem recebe: `mercadopago` ou `pagbank` |
| `INVITE_PRICE_CENTS` | O preço em centavos: `1990` é R$ 19,90 |

Deixe como estão `NODE_ENV`, `DB_HOST`, `DB_PORT`, `TRUST_PROXY` e `JWT_SECRET`. O `JWT_SECRET` já foi sorteado; se mudar depois, todos os clientes precisam entrar de novo na conta.

## 3. Enviar o sistema

1. No hPanel, abra **Sites → Adicionar site → Aplicativo Node.js** e escolha o domínio.
2. Escolha **enviar os arquivos** e selecione o `conviplay.zip`. São cerca de 225 MB, então pode demorar.
3. Confira as configurações:

| Campo | Valor |
|---|---|
| Framework | **Express** (se não aparecer, **Other**) |
| Versão do Node.js | **22** |
| Gerenciador de pacotes | **npm** |
| Comando de build | deixe vazio (se for obrigatório: `npm run build`) |
| Arquivo de entrada | `server.js` |
| Pasta de saída | deixe vazio |

4. Em **variáveis de ambiente**, importe o `variaveis.env` já preenchido.
5. Clique em **Implantar** (Deploy) e espere terminar.

## 4. Conferir

1. Abra `https://SEU-SITE/api/health`. Deve aparecer `{"ok":true}`.
2. Abra o site, crie uma conta e monte um convite.
3. Abra pelo celular e confira a música.

## 5. Pagamentos

### Mercado Pago

1. No Mercado Pago, abra **Suas integrações → ConviPlay → Produção → Credenciais de produção** e copie o **Access Token**. A Public Key não é usada.
2. No painel da Hostinger, crie `MERCADOPAGO_ACCESS_TOKEN` com esse valor e `PAYMENT_PROVIDER` com o valor `mercadopago`.
3. Implante de novo ou reinicie o aplicativo.
4. Faça uma compra de verdade com Pix. O convite deve ser liberado sozinho; depois, devolva o valor no painel do Mercado Pago. Pague com outra conta: o Mercado Pago não deixa você pagar para você mesmo.

- O token dá acesso à conta: cole só no painel da Hostinger. Se ele aparecer em uma conversa ou foto, renove.
- O sistema informa sozinho o endereço dos avisos de pagamento (`https://SEU-SITE/api/payments/mercadopago/notify`). Não precisa configurar webhook.
- O cliente paga à vista, na página do Mercado Pago, com Pix, cartão ou boleto.

### PagBank (para usar no lugar do Mercado Pago)

Crie `PAGBANK_TOKEN`, `PAGBANK_ENV` e troque `PAYMENT_PROVIDER` para `pagbank`. Deixe o token do Mercado Pago no painel por alguns dias, para reconhecer quem já tinha gerado um Pix ou boleto lá.


- Gere um **token de produção novo** no PagBank e coloque só no painel da Hostinger. O token antigo foi colado em uma conversa, então é melhor não usar.
- Os avisos de pagamento chegam em `https://SEU-SITE/api/payments/pagbank/notify`. O sistema informa esse endereço ao PagBank sozinho.
- Teste primeiro com `PAGBANK_ENV=sandbox` e o token de testes. Com o site no ar, peça a homologação; o registro das chamadas está em `docs/pagbank-homologacao.txt`.
- Depois de liberado, troque para `production` com o token novo.
- Pix e cartão de crédito são pagos em uma janela do próprio site; boleto e débito, na página do PagBank. A conta precisa ter uma **chave Pix ativa**.
- A janela usa outra parte do PagBank, a API de Pedidos. Envie também `docs/pagbank-homologacao-pix-cartao.txt` na homologação. Se só a página do PagBank for liberada, crie a variável `PAYMENT_MODAL` com o valor `off` até a janela ser aprovada.

Sempre que mudar uma variável, implante de novo ou reinicie o aplicativo.

## 6. E-mails do site

O site envia a confirmação do cadastro e o link para criar uma senha nova. Preencha no painel:

| Nome | O que colocar |
|---|---|
| `SMTP_HOST` | `smtp.hostinger.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | O e-mail que envia, por exemplo `suporte@conviplay.com.br` |
| `SMTP_PASSWORD` | A senha dessa caixa de e-mail |

Sem a senha, o site continua funcionando, mas não pede confirmação e não recupera senhas. Se você trocar a senha da caixa, troque aqui também.

## 7. Responder os pedidos de tema

1. No painel, crie a variável `ADMIN_EMAILS` com o e-mail da equipe. Para mais de uma pessoa, separe por vírgula.
2. Crie a conta no site com esse e-mail e abra o link de confirmação.
3. Entre e abra **Pedidos → Responder os pedidos dos clientes**.

Sem os e-mails configurados (passo 6), crie a conta **antes** da variável: depois dela, ninguém consegue cadastrar esse e-mail.

## Se algo der errado

Abra os **registros de execução** (Runtime logs) no painel do aplicativo.

| O que aparece | O que fazer |
|---|---|
| `Corrija as variáveis de ambiente` | A lista logo abaixo diz o que falta preencher |
| `Access denied` | Nome, usuário ou senha do banco estão errados |
| `pool timeout` ou `ECONNREFUSED` | Confira se `DB_HOST` é `127.0.0.1` |
| `O pagamento ainda não foi configurado` | Falta o `MERCADOPAGO_ACCESS_TOKEN` (ou o `PAGBANK_TOKEN`, se for ele que recebe) |
| `Mercado Pago respondeu 401` ou `403` | O Access Token está errado ou foi renovado: copie de novo |
| `O envio de e-mails não funciona` | Confira `SMTP_USER` e `SMTP_PASSWORD` |
| Site abre, mas aparece uma versão antiga | Limpe o cache no hPanel e recarregue a página |
| `Muitas tentativas seguidas` para muita gente ao mesmo tempo | Confira se a variável `TRUST_PROXY` existe e vale `2` |

## Atualizar o sistema depois

1. No projeto, rode `pnpm run package:hostinger`. Ele cria um `conviplay.zip` novo e não mexe no `variaveis.env`.
2. No painel, envie o novo zip e implante.

Contas, convites e fotos ficam no banco e **não são apagados** na atualização. Mesmo assim, faça antes uma cópia em **Bancos de dados → phpMyAdmin → Exportar**.

O envio automático pelo GitHub não é recomendado: as músicas e imagens ficam no Git LFS e podem não ser baixadas pela Hostinger.

## Google (SEO)

As páginas públicas ficam em `apps/frontend/src/pages/site`, e os textos em `apps/frontend/src/site`. O `pnpm run package:hostinger` monta cada uma em HTML pronto e gera o `robots.txt` e o `sitemap.xml`. Se duas páginas ficarem com o mesmo título, ou se faltar uma imagem, o pacote não é gerado.

- Tema novo de arte própria: escreva o texto em `site/themeTexts.ts` e salve a imagem de compartilhamento (1200 x 630) em `public/compartilhar/<slug>.jpg`.
- Página nova: crie a rota em `router/index.ts` e coloque o título, a descrição e o endereço em `site/meta.ts`.
- Não mude um endereço já publicado: o Google perde o histórico da página.
- O preço mostrado fica em `site/price.ts` e na descrição da página inicial em `site/meta.ts`; o cobrado, na variável `INVITE_PRICE_CENTS` do painel. Mude os dois juntos.
- Convites, conta e pagamento respondem com `noindex` e nunca devem aparecer na busca.

Depois de publicar, cadastre o site no Google Search Console e envie `https://conviplay.com.br/sitemap.xml`.
