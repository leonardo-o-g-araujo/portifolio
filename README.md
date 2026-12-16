# Portfólio

Site pessoal em React, TypeScript e Vite.

## Executar

```sh
npm install
npm run dev
```

Para gerar a versão de produção, execute `npm run build`. A pasta `dist` contém os arquivos para publicação. Use `npm run preview` para conferir a versão gerada.

## Personalizar

Edite `src/content.ts` para atualizar perfil, contatos, projetos e textos em português e inglês. A interface está em `src/main.tsx`. As imagens do cabeçalho estão em `public/images`. Os currículos para download estão em `public/curriculo.pdf` e `public/curriculo-en.pdf`.

## Sistema visual

O sistema usa cores e componentes próprios em `src/styles.css`.

- Fundo `#0b1621` e superfícies `#101f2d`.
- Texto `#eef5fc`, texto secundário `#a5b6c7` e destaque `#57b5ff`.
- Botões principais usam `#0968c5`.
- Tipografia do sistema com títulos de tamanho responsivo.
- Cartões com bordas discretas e cantos de 14 px.
- Navegação por teclado, foco visível e suporte à preferência por movimento reduzido.

As diretrizes de acessibilidade seguem como referência a [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Uma auditoria completa ainda é necessária antes da publicação.
