# Testes Funcionais Automatizados com Cypress – Equipe 1

- **Disciplina:** Qualidade de Software (BSI – IFBA Campus Feira de Santana)
- **Integrantes:** Luiz Felipe Correia Gomes e Igor Barbosa de Sousa
- **Aplicação testada:** SauceDemo (Swag Labs)
- **URL da aplicação:** https://www.saucedemo.com/

## Estrutura do Projeto

- `cypress.config.js`: Configuração principal do Cypress (`baseUrl` e pasta de screenshots).
- `package.json`: Dependências e scripts (`npm test`, `npm run cy:open`, `npm run cy:run`).
- `cypress/e2e/`: Scripts de testes automatizados em JavaScript (`login.cy.js`, `produtos.cy.js`, `carrinho.cy.js`, `checkout.cy.js`).
- `cypress/support/`: Comandos customizados (`commands.js`) e suporte global (`e2e.js`).
- `casos-de-teste.xlsx`: Planilha com o planejamento dos 15 casos de teste (`CT01`–`CT15`).
- `evidencias/automatizados/`: Registro em vídeo (`registro-em-video-dos-testes.mp4`) e log de execução (`resultado-execucao.txt`).
- `evidencias/manuais/`: Capturas de tela dos 5 testes manuais (`CT11`–`CT15`) e relatório `relatorio-testes-manuais.md`/`.pdf`.
- `relatorio-tecnico.md` e `relatorio-tecnico.pdf`: Relatório técnico completo da atividade.

## Como instalar e executar os testes

1. **Obter os arquivos do repositório:**
   ```bash
   git clone https://github.com/lufecrx/cypress-exercise.git
   cd cypress-exercise
   ```

2. **Instalar as dependências:**
   ```bash
   npm install
   npx cypress install
   ```

3. **Abrir o Cypress em modo interativo:**
   ```bash
   npm run cy:open
   ```
   *(Selecione **E2E Testing**, escolha o navegador e clique no arquivo de teste desejado.)*

4. **Executar todos os testes automatizados (modo headless):**
   ```bash
   npm test
   ```
