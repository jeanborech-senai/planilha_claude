# NP005 — Lista de Atividades Complementares

Sistema web para substituir a planilha de controle de atividades complementares e rateio de mensalistas.

## 🚀 Deploy no GitHub Pages

1. Crie um repositório no GitHub (ex: `np005-atividades`)
2. Faça upload de todos os arquivos desta pasta
3. Vá em **Settings → Pages → Source: main branch / root**
4. Acesse via `https://seuusuario.github.io/np005-atividades`

---

## 📁 Estrutura de arquivos

```
/
├── index.html          → Página principal
├── css/
│   └── style.css       → Estilos
├── js/
│   ├── data.js         → Camada de dados (localStorage + Supabase-ready)
│   ├── ui.js           → Utilitários de interface (modais, toasts, exports)
│   └── app.js          → Lógica principal
└── README.md
```

---

## 🔐 Senha do Supervisor

A senha padrão para acesso à aba **Mensalistas** é:

```
np005super
```

Para alterar, edite a linha no arquivo `js/app.js`:
```js
const SUPERVISOR_PASS = 'np005super'; // altere aqui
```

---

## 💾 Banco de dados atual: localStorage

Os dados são salvos no navegador via `localStorage`. Isso significa:
- ✅ Funciona sem servidor
- ✅ Não requer cadastro
- ⚠️ Dados são por navegador/dispositivo (não sincroniza entre computadores)

---

## 🔄 Migração futura para Supabase

### 1. Crie um projeto em [supabase.com](https://supabase.com)

### 2. Execute o SQL abaixo no SQL Editor do Supabase:

```sql
-- Mensalistas / Funcionários
CREATE TABLE mensalistas (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  matricula text NOT NULL,
  nome text NOT NULL,
  cargo text,
  status text DEFAULT 'ativo',
  created_at timestamptz DEFAULT now()
);

-- Meses ativos
CREATE TABLE meses (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  mes_key text UNIQUE NOT NULL,  -- ex: "2026-07"
  label text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Atividades por mês
CREATE TABLE atividades (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  mes_key text NOT NULL,
  tipo text,
  colaborador_id uuid REFERENCES mensalistas(id),
  colaborador text,
  matricula text,
  data date,
  hora_inicio time,
  hora_fim time,
  total_horas text,
  created_at timestamptz DEFAULT now()
);

-- Políticas de acesso público (RLS)
ALTER TABLE mensalistas ENABLE ROW LEVEL SECURITY;
ALTER TABLE meses ENABLE ROW LEVEL SECURITY;
ALTER TABLE atividades ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read_mensalistas" ON mensalistas FOR SELECT USING (true);
CREATE POLICY "public_read_meses" ON meses FOR SELECT USING (true);
CREATE POLICY "public_read_atividades" ON atividades FOR SELECT USING (true);
CREATE POLICY "public_insert_atividades" ON atividades FOR INSERT WITH CHECK (true);
CREATE POLICY "public_update_atividades" ON atividades FOR UPDATE USING (true);
CREATE POLICY "public_delete_atividades" ON atividades FOR DELETE USING (true);
-- Mensalistas: somente via service_role (supervisor)
```

### 3. Implemente o hook no `js/data.js`:

Substitua o stub `syncToSupabase()` pela integração real usando o SDK `@supabase/supabase-js` ou fetch direto para a REST API do Supabase.

---

## ✨ Funcionalidades

- [x] Abas por mês (com criação dinâmica de novos meses)
- [x] Aba de Mensalistas protegida por senha de supervisor
- [x] Modal de seleção de colaborador com busca
- [x] Cálculo automático de total de horas
- [x] Exportar para PDF (abre janela de impressão)
- [x] Exportar para DOC (download direto)
- [x] Toast de notificações
- [x] Totalizador de horas por mês
- [x] Interface responsiva

---

## 📄 Licença

Uso interno NP005.
