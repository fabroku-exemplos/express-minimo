# Express mínimo

API em [Express](https://expressjs.com) pronta para o [Fabroku](https://docs.fabroku.fabricadesoftware.ifc.edu.br).

| Arquivo | Para quê |
|---|---|
| `package.json` | O Fabroku detecta Node por ele; `engines.node` fixa a versão |
| `package-lock.json` | Versões exatas das dependências |
| `Procfile` | `web: npm start` |

O app escuta na porta da variável `PORT`, que o Fabroku define.

## No Fabroku

**Novo app** → este repositório, branch `main` → **Deploy App**. Não precisa de variável.

## Local

```bash
npm install && npm start
```
