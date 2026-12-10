### Estrutura de pastas e arquivos Front-End
```
frontend/
├── src/
│   ├── assets/
│   │   └── img/                # imagens e ícones usados no sistema
│   │
│   ├── components/             # componentes reutilizáveis
│   │   ├── FormularioSolicitacao/
│   │   │   ├── CamposALteracoesSolicitacao.jsx # apresenta professores, salas, períodos e alterações técnicas.
│   │   │   ├── CamposBasicosSolicitacao.jsx    # apresenta identificação, solicitante, departamentos, motivo e dados acadêmicos.
│   │   │   ├── FormularioSolicitacao.css       # concentra o layout e comportamento visual específico do formulário.
│   │   │   ├── FormularioSolicitacao.jsx       # controla o estado geral, prepara os dados para envio e envia ou limpa o formulário.
│   │   │   └── SelecaoMultipla.jsx             # fornece o seletor com várias opções para departamentos e períodos.
│   │   ├── Modal/
│   │   │   ├── Modal.css
│   │   │   └── Modal.jsx
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.css
│   │   │   └── Sidebar.jsx
│   │   ├── FormularioDepartamento.jsx
│   │   ├── FormularioSala.jsx
│   │   └── FormularioUsuario.jsx
│   │
│   ├── contexts/
│   │   ├── Auth/                # contexto de autenticação
│   │   │   ├── AuthContext.jsx 
│   │   │   ├── AuthProvider.jsx
│   │   │   ├── index.js
│   │   │   └── useAuth.jsx
│   │   └── Dados/
│   │       ├── DadosContext.jsx
│   │       ├── DadosProvider.jsx
│   │       ├── index.js
│   │       └── useDados.jsx
│   │
│   ├── layouts/
│   │   ├── PrivateLayout/
│   │   │   ├── PrivateLayout.css
│   │   │   └── PrivateLayout.jsx
│   │   └── PublicLayout/
│   │       └── PublicLayout.jsx
│   │
│   ├── modules/                # CRUD de cada entidade
│   │   ├── Departamento/
│   │   │   ├── Index.jsx
│   │   │   ├── ModalCreate.jsx
│   │   │   ├── ModalDelete.jsx
│   │   │   ├── ModalEdit.jsx
│   │   │   └── ModalShow.jsx
│   │   ├── Sala/
│   │   │   ├── Index.jsx
│   │   │   ├── ModalCreate.jsx
│   │   │   ├── ModalDelete.jsx
│   │   │   ├── ModalEdit.jsx
│   │   │   └── ModalShow.jsx
│   │   ├── Solicitacao/
│   │   │   ├── Index.jsx
│   │   │   ├── ModalCreate.jsx
│   │   │   ├── ModalDelete.jsx
│   │   │   ├── ModalEdit.jsx
│   │   │   └── ModalShow.jsx
│   │   └── Usuario/
│   │       ├── Index.jsx
│   │       ├── ModalCreate.jsx
│   │       ├── ModalDelete.jsx
│   │       ├── ModalEdit.jsx
│   │       └── ModalShow.jsx
│   │
│   ├── pages/
│   │   ├── Cadastro/
│   │   │   ├── Cadastro.css
│   │   │   └── Cadastro.jsx
│   │   ├── Inicio/
│   │   │   └── Inicio.jsx
│   │   └── Login/
│   │       ├── Login.css
│   │       └── Login.jsx
│   │
│   ├── routes/
│   │   ├── AdminRoute.jsx
│   │   └── Routes.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── departamentoService.js
│   │   ├── salaService.js
│   │   ├── solicitacaoService.js
│   │   └── usuarioService.js
│   │
│   ├── styles/
│   │   ├── forms.css
│   │   ├── global.css
│   │   ├── modules.css
│   │   ├── responsividade.css
│   │   ├── table.css
│   │   └── variables.css
│   │
│   ├── utils/
│   │   └── validaimagem.js
│   │
│   ├── App.jsx
│   ├── main.css
│   └── main.jsx
│
├── eslint.config.js
└── README.md
```
