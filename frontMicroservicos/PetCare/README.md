# Front-End Pet Care

Este projeto é um sistema completo de cadastro de pets e agendamento de serviços, com um foco na gestão e controle de agendamentos de serviços para animais de estimação. A plataforma oferece funcionalidades para cadastrar novos pets, agendar serviços e enviar notificações por e-mail sempre que um agendamento é realizado.

## Sumário

1. [Descrição](#descrição)
2. [Tecnologias Usadas](#tecnologias-usadas)
3. [Instalação](#instalação)
4. [Como Usar](#como-usar)
5. [Estrutura do Projeto](#estrutura-do-projeto)

## Descrição

### Funcionalidades principais:
- Cadastro de Pets e Agendamentos: Permite aos usuários cadastrar informações sobre os pets e agendar serviços para eles.

- Páginas principais:

    - Home: Página inicial do sistema.

    - Pets: Exibe todos os pets cadastrados no sistema.

    - Agendamentos: Lista todos os agendamentos realizados.

    - Notificações: Exibe todas as notificações geradas pelo sistema.

- Visualização e Edição de Pets: Através de uma página dedicada, o usuário pode visualizar e atualizar as informações de cada pet.

- Exclusão: Funcionalidade para excluir pets, agendamentos e notificações diretamente nas respectivas páginas, utilizando ícones para facilitar a interação.

- Sistema de Notificações por E-mail: Notificações automáticas por e-mail são enviadas sempre que um agendamento é criado, garantindo que os usuários sejam informados sobre os serviços programados.
    - Tem uma funcionalidade de marcar como lida uma notificação

## Tecnologias Usadas

- **HTML5** – Estrutura da página
- **CSS3** – Estilo e layout
- **TypeScript** – Lógica do lado cliente
- **Angular** – Para criação de componentes reutilizáveis e gerenciamento de estado
- **Docker** – Para subir o projeto em container

## Instalação

Passos para configurar o projeto em sua máquina local.

### Pré-requisitos

- **Node.js 22** (com o gerenciador de pacotes npm ou yarn)
  
Você pode baixar o Node.js [aqui](https://nodejs.org/).

- **Angular 19**

Você pode seguir os passos para baixar o Angular [aqui](https://angular.dev/installation).

### Passos para Instalar

1. Clone o repositório para sua máquina local:

    - com ssh:    
    ```bash
   git clone git@git.gft.com:mzam/desafioangular.git
    ```


    - com https:    
    ```bash
   git clone https://git.gft.com/mzam/desafioangular.git
    ```

2. Dentro do Ubuntu, acesse a pasta do repositório e dentro dela de o comando:
    ```bash
   docker compose up -d
    ```

3. Depois o projeto já estará acessível na url:

    http://localhost:4200/

### Estrutura do Projeto

```
/    # Raiz do projeto
├── /public      # Arquivos públicos estáticos
│   └── index.html
├── /src         # Arquivos de código-fonte
│   ├── /apps  # Todas os componentes, páginas e serviços
│   ├── /components  # Componentes reutilizáveis
│   ├── /pages   # Páginas principais
│   └── /styles  # Arquivos de estilo
├── Dockerfile # Arquivo dockerfile
├── nginx.conf # Arquivo de configuração do server nginx
├── package.json # Configurações do projeto e dependências
└── README.md    # Este arquivo
```