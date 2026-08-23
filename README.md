# Sublime Perfumes Fracionados

Ecommerce full-stack de perfumes importados fracionados, desenvolvido como projeto de portfólio. A aplicação oferece catálogo dinâmico, filtros, seleção de volume, carrinho persistente e criação de pedidos com validação de preço e estoque no servidor.

![Página inicial da Sublime](docs/sublime-home.png)

![Dashboard administrativo da Sublime](docs/sublime-dashboard.png)

## Principais funcionalidades

- Catálogo carregado por API, com pesquisa, categorias e ordenação.
- Página individual com variações de 2 mL, 5 mL e 10 mL.
- Carrinho persistido no navegador e limitado pelo estoque conhecido.
- Pedido gravado no H2 com preço recalculado pelo backend.
- Atualização transacional de estoque e quantidade de pedidos.
- Frete calculado no servidor, gratuito a partir de R$ 250.
- Dashboard responsivo com indicadores, catálogo, estoque e histórico de pedidos.
- Interface responsiva, navegação por teclado e redução de movimento.
- Dados locais recriados automaticamente a cada inicialização.

## Arquitetura

```mermaid
flowchart LR
    U[Cliente] --> R[React + Vite]
    R -->|GET /api/produtos| S[Spring Boot]
    R -->|GET /api/dashboard| S
    R -->|POST /api/checkout/orders| S
    S --> J[Spring Data JPA]
    J --> H[(H2 em memória)]
    H -->|catálogo, estoque e pedidos| J
```

O navegador envia apenas IDs e quantidades. O backend consulta os valores atuais, verifica a relação entre produto e variação, valida o estoque, calcula frete e total e somente então persiste o pedido.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, Vitest e Testing Library |
| Backend | Java 17, Spring Boot 3, Spring Data JPA, Spring Security e JUnit |
| Dados | H2 em memória, com catálogo inicializado automaticamente |
| Qualidade | ESLint, Gradle Test, npm audit, GitHub Actions e Dependabot |
| Infraestrutura | PowerShell para execução local e Docker Compose |

## Execução local

Requisitos: Java 17 ou superior, Node.js 20 ou superior e npm.

No Windows, execute na raiz:

```powershell
.\run-local.ps1
```

Acesse `http://localhost:5173`. Para encerrar:

```powershell
.\stop-local.ps1
```

Também é possível iniciar com Docker:

```bash
docker compose up --build
```

## Execução manual

Backend:

```powershell
cd backend
.\gradlew.bat bootRun
```

Frontend, em outro terminal:

```powershell
cd public_html
npm install
npm run dev
```

Serviços locais:

- Aplicação: `http://localhost:5173`
- Dashboard: `http://localhost:5173/dashboard`
- API: `http://localhost:8080/api/produtos?size=100`
- Console H2: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:digitaltricks`
- Usuário: `sa`
- Senha: vazia

## Endpoints usados pela interface

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/api/produtos?size=100` | Lista o catálogo ativo |
| GET | `/api/produtos/slug/{slug}` | Consulta um produto |
| GET | `/api/dashboard` | Consolida indicadores, estoque e pedidos |
| POST | `/api/checkout/orders` | Valida e registra um pedido local |

Exemplo de criação de pedido:

```json
{
  "items": [
    {
      "productId": 1,
      "variationId": 1,
      "quantity": 2
    }
  ]
}
```

## Testes e validação

```powershell
cd backend
.\gradlew.bat test

cd ..\public_html
npm run lint
npm test
npm run build
npm audit
```

A integração contínua executa essas verificações a cada push ou pull request.

## Estrutura

```text
backend/       API Spring Boot, regras de negócio, persistência e testes
public_html/   Aplicação React, estilos, assets e testes
.github/       CI e atualizações automatizadas de dependências
docs/          Imagens usadas na documentação
```

## Segurança e escopo

- Nenhuma credencial real é versionada.
- Valores enviados pelo navegador não são usados no cálculo do pedido.
- Alterações de catálogo permanecem protegidas por papel administrativo.
- O fluxo público não solicita informações pessoais ou financeiras.
- O banco é efêmero e existe somente enquanto o backend está em execução.

O projeto representa a experiência e a arquitetura de uma loja. Integrações comerciais, pagamento e entrega não são executados neste ambiente local.

## Licença

Distribuído sob a licença MIT. Consulte `LICENSE`.
