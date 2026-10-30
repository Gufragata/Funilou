# Funilou — Vistoria e Orçamento para Oficinas 🚗🔧

O **Funilou** é um Progressive Web App (PWA) moderno e ágil, desenvolvido para substituir o tradicional bloco de papel de funilaria e pintura por uma experiência digital interativa, rápida e prática.

Construído sob medida para a rotina pesada de oficinas automotivas: botões grandes, contraste otimizado, digitação mínima e um **Carro 360° Universal Interativo em SVG**.

---

## ✨ Principais Funcionalidades

### 1. 🔄 Carro 360° Universal Interativo (SVG)
- **5 Vistas Completas**: Frente, Lateral Direita, Traseira, Lateral Esquerda e Vista Superior (Topo).
- **Navegação Fluida**: Rotação natural por gestos de arraste (touch/swipe no celular), setas de navegação e abas de seleção direta.
- **Peças 100% Separadas**: Cada componente externo (capô, para-choques, portas, paralamas, teto, retrovisores) é um elemento `<path>` vetorial clicável com destaque visual.
- **Persistência de Cores**: Peças com avaria marcada ficam destacadas em cor fixa (com indicador `!`), persistindo ao girar o carro.
- **Modo Debug (`?debug=1`)**: Botão no painel para visualizar o contorno e identificador de cada peça clicável do carro.

### 2. 🛠️ Painel Tátil de Avarias
- Abre como *bottom sheet* ergonômico no celular ou painel lateral no tablet.
- **Campo de texto amplo**: *"O que aconteceu / o que precisa ser feito"*.
- **Atalhos rápidos com um toque**:
  - `Troca`, `Amassado`, `Riscado`, `Quebrado`, `Faltante`, `Trincado` e `Pintura` (ao tocar, o texto é adicionado automaticamente).
- Valor estimado em R$ (opcional).
- Anexo de fotos reais das avarias com pré-visualização em miniaturas.
- Ações rápidas de *Salvar Marcação* e *Remover*.

### 3. 🏗️ Peças Estruturais
- Seção dedicada para componentes estruturais que não aparecem no desenho externo:
  - *Assoalho, caixas de ar E/D, caixa de estepe, longarinas E/D, painel dianteiro/traseiro e pés de coluna E/D*.
- Mesmo painel detalhado de avarias e valores.

### 4. 👤 Cadastro Inteligente de Cliente e Veículo
- **Cliente**: Validação com algoritmo matemático de CPF (com máscara `000.000.000-00`) e telefone WhatsApp com máscara nacional.
  - **Reaproveitamento automático**: Ao digitar um CPF ou telefone já cadastrado, os dados são preenchidos instantaneamente.
- **Veículo**: Placa Mercosul e tradicional com busca automática, marca, modelo, ano, cor e campo *"outros itens/pertences"* (sem campo de combustível).

### 5. 📱 PWA & Offline-First
- Instalável na tela inicial de celulares e tablets Android e iOS.
- Service Worker com cache e repositório local resiliente: funciona mesmo se a oficina estiver em área sem sinal de internet.
- Integração nativa pronta para Supabase (Postgres, Auth e Storage).

### 6. 🏷️ Identidade da Oficina em Destaque (White-label Ready)
- O nome e telefone da oficina aparecem em destaque no cabeçalho e nos orçamentos.
- A marca Funilou aparece discretamente no rodapé.
- Textos e termos centralizados em constantes (`src/config/branding.ts` e `src/config/strings.ts`).

---

## 🚀 Tecnologias Utilizadas

- **Frontend**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 5](https://vitejs.dev/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **PWA**: Web App Manifest + Service Worker nativo para cache offline
- **Backend / Persistência**: Supabase (PostgreSQL + RLS + Auth + Storage) com fallback automático para LocalStorage / IndexedDB

---

## 📂 Estrutura do Projeto

```
funilou/
├── public/
│   ├── icon.svg             # Ícone do PWA e Favicon
│   ├── manifest.json        # Manifesto PWA
│   └── sw.js                # Service Worker para cache offline
├── src/
│   ├── config/
│   │   ├── branding.ts      # Nome do app, versão e identidade centralizada
│   │   └── strings.ts       # Dicionário de termos em pt-BR desacoplado
│   ├── types/
│   │   ├── vehicle.types.ts # Tipagens de peças, danos e vistas
│   │   └── quote.types.ts   # Tipagens de cliente, veículo e orçamento
│   ├── lib/
│   │   ├── formatters.ts    # Validador de CPF, máscaras BRL, placa e telefone
│   │   ├── storage.ts       # Repositório local com dados demonstrativos
│   │   └── supabase.ts      # Cliente Supabase
│   ├── services/
│   │   ├── authService.ts   # Autenticação da oficina
│   │   ├── customerService.ts # Deduplicação e cadastro de clientes
│   │   ├── vehicleService.ts  # Busca por placa e cadastro de veículos
│   │   └── quoteService.ts    # Totais, categorias e status
│   ├── components/
│   │   ├── common/          # Componentes reutilizáveis (Button, Input, Badge, Modal)
│   │   ├── layout/          # Header da oficina e Layout shell
│   │   ├── car/             # Módulo do Carro 360°
│   │   │   ├── CarViewer.tsx          # Controle do giro 360, swipe e abas
│   │   │   ├── PartDamagePanel.tsx    # Painel tátil de avarias
│   │   │   ├── StructuralPartsList.tsx# Lista de peças estruturais
│   │   │   ├── MarkedPartsSummary.tsx # Resumo das avarias marcadas
│   │   │   ├── partsConfig.ts         # Catálogo de peças e atalhos rápidos
│   │   │   └── views/                 # Componentes SVG por vista
│   │   │       ├── FrontView.tsx      # Vista Frontal
│   │   │       ├── RightSideView.tsx  # Vista Lateral Direita
│   │   │       ├── RearView.tsx       # Vista Traseira
│   │   │       ├── LeftSideView.tsx   # Vista Lateral Esquerda
│   │   │       ├── TopView.tsx        # Vista Superior
│   │   │       └── CarPartPath.tsx    # Elemento base interativo com hover/badge
│   │   └── quote/
│   │       └── CustomerVehicleForm.tsx# Cadastro de Cliente e Veículo
│   └── pages/
│       ├── LoginPage.tsx              # Login da oficina com atalho de demonstração
│       ├── NewInspectionPage.tsx      # Fluxo guiado de vistoria
│       └── HistoryPage.tsx            # Histórico de clientes e veículos
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 🛠️ Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- `npm` ou `yarn`

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Gufragata/Funilou.git
   cd Funilou
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador:**
   Abra [http://localhost:5173](http://localhost:5173).

---

## 🧪 Como Testar

1. **Acesso Rápido**: Na tela de login, clique em *"Preencher dados de teste da oficina"* e depois em *"Entrar no Sistema"*.
2. **Reaproveitamento de Dados**:
   - Digite o CPF `123.456.789-09` e veja o cadastro de *Roberto de Almeida* ser carregado automaticamente.
   - Digite a placa `BRA2E19` para preencher o *Volkswagen Nivus Highline*.
   - Clique em **"Avançar para Vistoria 360 do Carro"**.
3. **Carro 360°**:
   - Use as setas ou arraste com o dedo para girar o veículo.
   - Toque em qualquer peça (ex: *Porta dianteira*, *Capô*, *Para-choque*) para abrir o painel.
   - Toque em botões de atalho (*Amassado*, *Pintura*) e preencha a descrição e valor.
   - Salve a avaria e veja a peça ficar colorida no desenho.
4. **Modo Debug**:
   - Clique no ícone de inseto no topo do visualizador (ou adicione `?debug=1` na URL) para conferir os contornos e identificadores das peças.
5. **Histórico**:
   - Clique na aba *"Histórico"* para visualizar os clientes e veículos registrados.

---

## 📄 Licença

Este projeto é desenvolvido para uso em oficinas automotivas.
>>>>>>> 5adc746 (feat: initial commit of Funilou with 360 car viewer and inspection flow)
