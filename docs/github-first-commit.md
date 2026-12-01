# Primeiro repositório no GitHub

## 1. Criar o repositório no GitHub

1. Acesse https://github.com/new.
2. Defina um nome em kebab-case, por exemplo `gustavo-rocha-viana-portfolio`.
3. Escolha **Private** se quiser publicar apenas a estrutura inicialmente.
4. Não marque criação de README, `.gitignore` ou licença nesta primeira vez, pois o projeto já contém esses arquivos.
5. Copie a URL HTTPS mostrada pelo GitHub.

## 2. Inicializar o projeto localmente

Execute no terminal dentro da pasta do projeto:

```powershell
git init
git branch -M main
git add .
git commit -m "feat: initial portfolio structure"
```

## 3. Conectar ao GitHub

Substitua a URL pelo repositório criado:

```powershell
git remote add origin https://github.com/SEU-USUARIO/gustavo-rocha-viana-portfolio.git
git push -u origin main
```

## Antes do primeiro commit

```text
git status
git diff --stat
```

Não faça commit de `.env.local`, credenciais, `node_modules` ou arquivos `.next`.
