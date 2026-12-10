# Sistema de Pedidos Web

Interface web do Sistema de Pedidos, criada como projeto de estudos e portfólio. A aplicação oferece uma experiência completa para clientes, lojistas, entregadores e administradores acompanharem e gerenciarem pedidos, produtos e usuários.

Este projeto consome a [Sistema de Pedidos API](https://github.com/carloseduardoscc/Sistema_Pedidos_JPA), responsável pelas regras de negócio, autenticação e persistência dos dados.

## Funcionalidades

- Catálogo público de produtos com busca e paginação.
- Cadastro de clientes, login por e-mail e senha e login com Google.
- Autenticação baseada em cookies, renovação de sessão e logout.
- Carrinho de compras e abertura de novos pedidos.
- Inclusão, atualização e remoção de itens do pedido.
- Acompanhamento do histórico e do status de pedidos.
- Fluxo operacional de pedidos para pagamento, envio, entrega e cancelamento.
- Experiências e permissões específicas para os papéis `CLIENTE`, `LOJISTA`, `ENTREGADOR` e `ADMIN`.
- Gestão de produtos para lojistas e administradores.
- Consulta, busca, atualização e desativação de usuários para administradores.
- Mensagens de erro, indicadores de carregamento e página de erro para melhorar a experiência de uso.

## Tecnologias

- React 19
- TypeScript
- Vite
- React Router
- Font Awesome
- ESLint
- Docker, Nginx e Node.js 22

## Estrutura do projeto

```text
src/
├── app/          Componentes de aplicação, rotas protegidas e tratamento de erros
├── components/   Componentes reutilizáveis, cabeçalho, pop-ups e carregamento
├── contexts/     Contexto de autenticação e dados do usuário
├── pages/        Telas de produtos, carrinho, pedidos, usuários e autenticação
├── service/      Cliente HTTP e serviços de integração com a API
├── types/        Tipos e contratos usados pela aplicação
└── util/         Funções auxiliares de formatação e navegação
```

## Pré-requisitos

- Node.js 22 ou superior
- npm
- A [API do Sistema de Pedidos](https://github.com/carloseduardoscc/Sistema_Pedidos_JPA) em execução
- Docker, opcionalmente, para execução em contêiner

## Como executar localmente

Clone o repositório, instale as dependências e inicie o servidor de desenvolvimento:

```bash
git clone https://github.com/carloseduardoscc/SistemaPedidosWeb.git
cd SistemaPedidosWeb
npm install
npm run dev
```

Por padrão, a aplicação será disponibilizada pelo Vite. Consulte a URL exibida no terminal, normalmente `http://localhost:5173`.

## Configuração de ambiente

Crie um arquivo `.env.development` na raiz do projeto e informe a URL da API:

```env
VITE_API_URL=http://localhost:8080
```

Para uma implantação, defina a mesma variável com a URL pública do back-end durante o processo de build.

Como a autenticação utiliza cookies, configure também o CORS da API para permitir a origem do front-end, por exemplo `http://localhost:5173` no desenvolvimento.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão otimizada em `dist/`. |
| `npm run preview` | Publica localmente a versão gerada para conferência. |
| `npm run lint` | Executa a análise estática com ESLint. |

## Docker

O projeto possui um `Dockerfile` com build em múltiplos estágios. A imagem final é servida pelo Nginx e já possui a configuração necessária para o React Router funcionar em rotas diretas.

```bash
docker build --build-arg VITE_API_URL=http://localhost:8080 -t sistema-pedidos-web .
docker run --rm -p 8080:80 sistema-pedidos-web
```

Após iniciar o contêiner, acesse `http://localhost:8080`.

> Ao executar o front-end em Docker, ajuste `VITE_API_URL` para uma URL que seja alcançável pelo navegador. Se a API também estiver em contêiner, use a URL exposta pelo ambiente de implantação ou uma rede Docker configurada para ambos os serviços.

## Integração com a API

O cliente HTTP centraliza as requisições no arquivo `src/service/apiClient.ts`. A URL-base vem de `VITE_API_URL` e todas as chamadas utilizam `credentials: "include"` para permitir o envio dos cookies de autenticação.

A API integrada oferece:

| Recurso | Uso no front-end |
| --- | --- |
| Autenticação | Cadastro, login, login com Google, renovação de sessão e logout. |
| Produtos | Catálogo, pesquisa, detalhes e gestão de produtos. |
| Pedidos | Criação, carrinho, itens, histórico e mudanças de status. |
| Usuários | Perfil do usuário, atualização de dados e administração. |

Consulte o repositório do back-end para a documentação completa dos endpoints e das variáveis de ambiente: [Sistema de Pedidos API](https://github.com/carloseduardoscc/Sistema_Pedidos_JPA).

## Projeto relacionado

Este repositório contém o front-end. O back-end correspondente está em [Sistema de Pedidos API](https://github.com/carloseduardoscc/Sistema_Pedidos_JPA).

## Autor

Desenvolvido por [Carlos Eduardo](https://github.com/carloseduardoscc) como projeto de estudos para portfólio.
