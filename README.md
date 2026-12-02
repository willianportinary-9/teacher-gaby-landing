# Teacher Gaby Idiomas & Inspiração

Site com as páginas Início e Planos, feito com HTML, JavaScript, Tailwind CSS e Vite.

## Estrutura

```text
teacher-gaby/
├── index.html             Página Início
├── planos/
│   └── index.html         Página Planos
├── public/
│   └── imagens/           Pasta para as imagens definitivas
├── src/
│   ├── conteudo.js        Vídeos, links, planos e respostas
│   ├── main.js            Menu e exibição do conteúdo
│   └── styles.css         Tailwind CSS e cores do projeto
├── .gitignore
├── package.json          Dependências e comandos
├── package-lock.json     Versões usadas na instalação
├── vite.config.js        Configuração do Vite para as duas páginas
└── README.md              Este guia
```

## Como abrir no Windows

1. Extraia o ZIP pelo Explorador de Arquivos.
2. No VS Code, abra **Arquivo → Abrir Pasta** e selecione a pasta `teacher-gaby` que contém o `package.json`.
3. Abra **Terminal → Novo Terminal** e rode `node --version`. Se o comando não for reconhecido, instale o [Node.js LTS](https://nodejs.org/pt-br/download), feche e abra o VS Code e verifique novamente. Para esta base, use Node.js 20.19 ou superior na série 20, ou Node.js 22.12 ou superior.
4. No terminal, execute:

```powershell
npm.cmd install
npm.cmd run dev
```

5. Abra no navegador o endereço **Local** que aparecer no terminal. Geralmente será `http://localhost:5173/`. Clique em **Planos** para testar a segunda página.
6. Para parar a prévia, pressione `Ctrl+C` no terminal. Para iniciar de novo, use `npm.cmd run dev`.

O comando `npm.cmd run build` gera a pasta `dist/`, com os arquivos para publicação.


## Como trocar o conteúdo

Abra `src/conteudo.js` no VS Code e edite os textos entre aspas. Salve com `Ctrl+S` para ver a mudança na prévia.

| Campo | O que preencher |
| --- | --- |
| `links.youtube` | Endereço do canal do YouTube. |
| `links.instagram` | Endereço do perfil do Instagram. |
| `links.whatsapp` | Número com DDI e DDD, somente dígitos. Para um número brasileiro, comece com `55`. |
| `videos` | Título e link de cada vídeo. Coloque primeiro o vídeo de boas-vindas. O YouTube precisa permitir a incorporação do vídeo. |
| `planos` | Nome, descrição e preço de cada plano. Exemplo de formato de preço `'R$ 150,00 por mês'`. |
| `perguntas` | Respostas sobre nível inicial, horários e reposição. |

Ao preencher o WhatsApp, os botões de cada plano abrem a conversa com o nome do plano na mensagem. Para editar a apresentação da professora ou a descrição de como são as aulas, procure essas seções no `index.html`.

Para adicionar outro vídeo, copie uma linha da lista `videos`, cole abaixo das demais e edite `titulo` e `link`.
