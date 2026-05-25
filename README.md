# 🌓 React Context API - Dynamic Theme Switcher

Uma aplicação demonstrativa desenvolvida com **React**, **TypeScript** e **Vite** para exemplificar o uso prático da **Context API** do React (através do hook `useContext`) para o gerenciamento de estado global de temas (Claro e Escuro).

---

## 🎯 Objetivo do Projeto

O objetivo principal deste projeto é resolver o problema de *Prop Drilling* (passar propriedades por múltiplos níveis de componentes filhos). Utilizando a Context API, criamos um sistema centralizado de tema onde qualquer componente da aplicação (como o `BotaoTema`) pode ler e alterar o estado visual global instantaneamente.

## 🛠️ Tecnologias Utilizadas

* **React 19 / 18** (Biblioteca SPA)
* **TypeScript** (Tipagem estática e segurança de código)
* **Vite** (Ferramenta de build ultra-rápida)
* **CSS3** (Estilização baseada em classes de tema dinâmicas)

---

## 📂 Estrutura de Arquivos (Contexto)

Com base na arquitetura modularizada do projeto, a lógica do tema fica centralizada dentro da pasta `src/contexts/ThemeContext`:

```text
src/
├── assets/
├── components/
│   └── BotaoTema.tsx         # Componente isolado que consome e altera o tema
├── contexts/
│   └── ThemeContext/
│       ├── ThemeContext.tsx  # Criação do contexto com React.createContext
│       ├── ThemeProvider.tsx # Provedor que encapsula a árvore de componentes
│       └── useTheme.tsx      # Custom Hook para consumo simplificado do tema
├── App.css
├── App.tsx                   # Ponto central que envelopa a aplicação com o Provider
└── main.tsx



A arquitetura foi dividida didaticamente em 3 pilares:

ThemeContext.tsx (O Canal): Cria a definição e o espaço onde a string do tema (light ou dark) e a função toggleTheme ficarão armazenadas.

ThemeProvider.tsx (A Torre de Transmissão): Componente que envolve a aplicação no App.tsx. Ele possui o estado real do tema e o distribui para todos os nós filhos através da propriedade value.

useTheme.tsx (O Receptor): Um Custom Hook que valida se o contexto está sendo usado no lugar correto e simplifica o uso do useContext(ThemeContext) direto nos componentes finais.


Exemplo de Uso no Componente:

// src/components/BotaoTema.tsx
import React from 'react';
import { useTheme } from '../contexts/ThemeContext/useTheme';

const BotaoTema: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className="theme-toggle-btn">
      Mudar para tema {theme === 'light' ? 'Escuro' : 'Claro'}
    </button>
  );
};

Como Executar o Projeto:

Clone o repositório:
git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)

Entre no diretório do projeto:
cd nome-do-repositorio

Instale as dependências:
npm install

Inicie o servidor de desenvolvimento (Vite):
npm run dev

Abra o navegador no endereço indicado pelo terminal.




