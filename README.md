# IFSALAS: Sistema de Organização para o Espaço Acadêmico

O IFSalas é um projeto de pesquisa e inovação tecnológica desenvolvido no curso de Tecnologia em Sistemas para Internet do IFSul – Campus Pelotas. Nesta versão do semestre 4, o sistema evoluiu para uma aplicação web full stack e segue como MVP acadêmico em desenvolvimento para o Trabalho de Conclusão de Curso.

O objetivo é centralizar e simplificar o gerenciamento de solicitações de uso de salas e laboratórios, substituindo processos baseados em planilhas. A aplicação busca reduzir erros e duplicidade, além de facilitar a comunicação entre departamentos acadêmicos.

## Funcionalidades

- Autenticação e gerenciamento de usuários.
- Cadastro e gerenciamento de salas e departamentos.
- Criação, consulta e gerenciamento de solicitações de uso de espaços.
- Associação de solicitações a períodos, salas, professores e departamentos.
- Upload de imagens de perfil.

## Tecnologias

- **Back-end:** PHP 8.3+ e Laravel 13, com API REST e Laravel Sanctum para autenticação.
- **Front-end:** React 19, JavaScript, React Router e Tailwind CSS.
- **Integração e build:** Vite e Laravel Vite Plugin.
- **Banco de dados:** MariaDB/MySQL.
- **Imagens:** Cloudinary para upload e armazenamento de imagens de perfil.
- **Ambiente local:** Docker com Laravel Sail.
- **Deploy:** Heroku, configurado pelo `Procfile`.

O back-end e o front-end estão no mesmo repositório, organizados como um monorepo. A interface React fica em `resources/js/frontend` e é servida pelo Laravel; a API está disponível sob o prefixo `/api/v1`.

## Deploy

A aplicação foi publicada no Heroku usando o `Procfile` da raiz do projeto. As credenciais e configurações dos serviços externos, como banco de dados e Cloudinary, são definidas como variáveis de ambiente na configuração do Heroku.

Acesse o sistema: https://ifsalas-79e59a80a31d.herokuapp.com/

## Repositório

https://github.com/alexlemos-if/ifsul-projeto-ifsalas-semestre4

---

# Estrutura de pastas e arquivos IFSalas

```
ifsalas/
│
├── app/                                # Código principal da aplicação
│   ├── Exceptions/
│   │   └── ExceptionJsonResponse.php   # Padronização das respostas de erro da API
│   │
│   ├── Http/
│   │   ├── Controllers/                # Controladores que recebem as requisições
│   │   │   ├── Api/
│   │   │   │   ├── Auth/
│   │   │   │   │   ├── LoginController.php
│   │   │   │   │   └── LoginTokensController.php
│   │   │   │   ├── Controller.php      # Controller base da API
│   │   │   │   ├── DepartamentoController.php  # CRUD de departamentos
│   │   │   │   ├── SalaController.php          # CRUD de salas
│   │   │   │   ├── SolicitacaoController.php   # CRUD de solicitações
│   │   │   │   └── UserController.php          # CRUD de usuários
│   │   │   ├── Controller.php          # Controller base Web
│   │   │   ├── DepartamentoController.php
│   │   │   ├── HomeController.php
│   │   │   ├── SalaController.php
│   │   │   ├── SolicitacaoController.php
│   │   │   └── UserController.php
│   │   │
│   │   ├── Middleware 
│   │   │   └── ForceJsonResponse.php   # define o cabeçalho Accept da requisição
│   │   │
│   │   ├── Requests/                   # Regras de validação de entrada
│   │   │   ├── DepartamentoStoreRequest.php
│   │   │   ├── DepartamentoUpdateRequest.php
│   │   │   ├── LoginRequest.php
│   │   │   ├── SalaStoreRequest.php
│   │   │   ├── SalaUpdateRequest.php
│   │   │   ├── SolicitacaoStoreRequest.php
│   │   │   ├── SolicitacaoUpdateRequest.php
│   │   │   ├── UserStoreRequest.php
│   │   │   └── UserUpdateRequest.php
│   │   │
│   │   └── Resources/                  # Formatação das respostas JSON da API
│   │       ├── AlteracaoProfessorResource.php
│   │       ├── DepartamentoResource.php
│   │       ├── DepartamentoResourceCollection.php
│   │       ├── DepartamentoStoredResource.php
│   │       ├── DepartamentoUpdatedResource.php
│   │       ├── PeriodoResource.php
│   │       ├── SalaResource.php
│   │       ├── SalaResourceCollection.php
│   │       ├── SalaStoredResource.php
│   │       ├── SalaUpdatedResource.php
│   │       ├── SolicitacaoResource.php
│   │       ├── SolicitacaoResourceCollection.php
│   │       ├── SolicitacaoStoredResource.php
│   │       ├── SolicitacaoUpdatedResource.php
│   │       ├── UserResource.php
│   │       ├── UserResourceCollection.php
│   │       ├── UserStoredResource.php
│   │       └── UserUpdatedResource.php
│   │
│   ├── Models/                         # Representação das tabelas do banco
│   │   ├── AlteracaoProfessor.php
│   │   ├── Departamento.php
│   │   ├── Periodo.php
│   │   ├── Sala.php
│   │   ├── Solicitacao.php
│   │   └── User.php
│   │
│   ├── Policies/                         # Representação das tabelas do banco
│   │   ├── DepartamentoPolicy.php
│   │   ├── SalaPolicy.php
│   │   ├── SolicitacaoPolicy.php
│   │   └── UserPolicy.php
│   │
│   └── Providers/                      # Registro e inicialização de serviços
│       └── AppServiceProvider.php
│
├── bootstrap/                          # Inicialização do framework Laravel
│   ├── cache/
│   │   ├── .gitignore
│   │   ├── packages.php
│   │   └── services.php
│   ├── app.php                         # Configura rotas, middlewares e tratamento de erros
│   └── providers.php
│
├── config/                             # Arquivos de configuração da aplicação
│
├── database/
│   ├── backup/                         # Backup do banco de dados
│   │   └── ifsalas.sql                 
│   ├── factories/                      # Geração de dados fictícios
│   │   ├── AlteracaoProfessorFactory.php
│   │   ├── DepartamentoFactory.php
│   │   ├── PeriodoFactory.php
│   │   ├── SalaFactory.php
│   │   ├── SolicitacaoFactory.php
│   │   └── UserFactory.php 
│   ├── migrations/                     # Estrutura das tabelas do banco
│   │   ├── 0001_01_01_000000_create_users_table.php
│   │   ├── 0001_01_01_000001_create_cache_table.php
│   │   ├── 0001_01_01_000002_create_jobs_table.php
│   │   ├── 2026_09_09_200232_create_salas_table.php
│   │   ├── 2026_09_09_200236_create_departamentos_table.php
│   │   ├── 2026_10_12_164407_create_personal_access_tokens_table.php
│   │   ├── 2026_11_05_001915_create_solicitacoes_table.php
│   │   ├── 2026_11_21_172040_create_alteracao_professores_table.php
│   │   ├── 2026_11_21_172044_create_periodos_table.php
│   │   ├── 2026_11_21_172128_create_solicitacao_salas_table.php
│   │   └── 2026_11_21_172132_create_solicitacao_departamentos_table.php
│   ├── seeders/
│   │   └── DatabaseSeeder.php          # Popular banco com dados iniciais
│   │   └── SolicitacaoSeeder.php
│   └── .gitignore
│
├── public/                             # Porta de entrada da aplicação
│
├── resources/                          # Arquivos de interface (views, css e js)
│   ├── css/
│   ├── js/
│   │   ├── frontend/                   # Pasta com o front desenvolvido com o react
│   │   │   ├── src/
│   │   │   ├── eslint.config.js
│   │   │   └── README.md               # Readme do front
│   │   └── app.js
│   └── views/
│       └── index.blade.php             # Encaminha para 'resources/js/frontend/src/main.jsx'
│
├── routes/
│   ├── api.php                         # Rotas da API REST
│   ├── console.php                     # Comandos personalizados Artisan
│   └── web.php                         # Rotas Web
│
├── storage/                            # Logs, cache e arquivos temporários
│
├── tests/
│   ├── Feature/                        # Testes de integração
│   │   └── ExampleTest.php
│   ├── Postman/                        # Collection Postman
│   │   └── IFSalas_API.postman_collection.json 
│   ├── Unit/                           # Testes unitários
│   │   └── ExampleTest.php
│   └── TestCase.php
│
├── vendor/                             # Dependências instaladas pelo Composer
│
├── .editorconfig                       # Padronização de código
├── .env                                # Configurações locais da aplicação
├── .env.example                        # Exemplo de configuração
├── .gitattributes
├── .gitignore
├── .npmrc
├── AGENTS.md
├── artisan                             # Ferramenta de linha de comando Laravel
├── CLAUDE.md
├── compose.yaml                        # Configuração Docker
├── composer.json                       # Dependências PHP
├── composer.lock
├── package.json                        # Dependências JavaScript
├── phpunit.xml                         # Configuração dos testes
├── README.md                           # Documentação do projeto
└── vite.config.js                      # Configuração do Vite
```
