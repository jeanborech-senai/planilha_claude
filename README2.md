# Como migrar para o Supabase — Passo a passo

## Pré-requisitos
- Conta no [supabase.com](https://supabase.com) ✅
- Projeto criado ✅
- URL do projeto: `https://ybisicqjkklxapyrevbw.supabase.co`

---

## PASSO 1 — Criar as tabelas

1. Acesse seu projeto no Supabase
2. Vá em **SQL Editor → New Query**
3. Cole o conteúdo do arquivo `01_create_tables.sql` e clique em **Run**
4. Deve aparecer "Success. No rows returned"

---

## PASSO 2 — Inserir dados iniciais

1. No **SQL Editor → New Query**
2. Cole o conteúdo do arquivo `02_seed_data.sql` e clique em **Run**
3. Os 6 mensalistas e o mês de Julho/2026 serão inseridos

---

## PASSO 3 — Pegar a chave anon public

1. Supabase → **Settings → API**
2. Copie a chave **`anon public`** (não a service_role)

---

## PASSO 4 — Atualizar o projeto

Substitua os arquivos no seu repositório GitHub:

| Arquivo deste pacote | Substitui |
|---|---|
| `data.js` | `js/data.js` |
| `app.js`  | `js/app.js`  |

Depois, **abra o novo `js/data.js`** e cole sua chave anon na linha:
```js
const SUPABASE_ANON = 'COLE_AQUI_SUA_ANON_PUBLIC_KEY';
```

---

## PASSO 5 — Migrar dados existentes do localStorage (opcional)

Se você já usou o sistema antigo e tem dados salvos no navegador:

1. Abra o site no navegador
2. Abra o **Console do navegador** (F12 → Console)
3. Cole e execute:
```js
const log = await DB.migrateFromLocalStorage();
console.log(log);
```
4. Você verá algo como:
```
✓ 6 mensalistas migrados
✓ 1 meses migrados
✓ 23 atividades migradas
🎉 Migração concluída! Você pode limpar o localStorage agora.
```
5. Após confirmar, limpe o localStorage antigo:
```js
localStorage.removeItem('np005_mensalistas');
localStorage.removeItem('np005_meses');
localStorage.removeItem('np005_atividades');
```

---

## PASSO 6 — Commit e deploy

```bash
git add js/data.js js/app.js
git commit -m "feat: migração para Supabase"
git push
```

O GitHub Pages atualiza automaticamente em ~1 minuto.

---

## ✅ Resultado final

| Funcionalidade | Antes (localStorage) | Depois (Supabase) |
|---|---|---|
| Dados compartilhados | ❌ por dispositivo | ✅ todos acessam |
| Backup automático | ❌ | ✅ |
| Múltiplos usuários | ❌ | ✅ |
| Funciona offline | ✅ | ❌ (precisa de internet) |
| Custo | Grátis | Grátis (plano free do Supabase) |

---

## Segurança das chaves

- **`anon public`** → vai no código do site. É segura para leitura e escrita de atividades.
- **`service_role`** → usada internamente para operações de supervisor (mensalistas). Para uso corporativo interno é aceitável. Em produção pública futura, mova para uma Edge Function do Supabase.