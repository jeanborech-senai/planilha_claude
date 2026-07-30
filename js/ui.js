/**
 * ui.js — Utilitários de interface
 */

const UI = (() => {

  /* ===== MODALS ===== */
  const openModal = (id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  };

  const closeModal = (id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  // Close on overlay click or [data-close] buttons
  document.addEventListener('click', e => {
    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) {
      closeModal(closeBtn.dataset.close);
      return;
    }
    if (e.target.classList.contains('modal-overlay')) {
      e.target.classList.remove('open');
    }
  });

  // ESC key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    }
  });

  /* ===== TOAST ===== */
  const toast = (msg, type = 'success', duration = 3000) => {
    const container = document.getElementById('toast-container');
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠'
    };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<span>${icons[type] || '•'}</span> ${msg}`;
    container.appendChild(t);
    setTimeout(() => {
      t.style.animation = 'fadeOut .25s ease forwards';
      setTimeout(() => t.remove(), 300);
    }, duration);
  };

  /* ===== CONFIRM DIALOG ===== */
  const confirm = (msg) => window.confirm(msg);

  /* ===== FORM VALIDATION ===== */
  const markInvalid = (input) => input.classList.add('invalid');
  const clearInvalid = (input) => input.classList.remove('invalid');

  const validateRequired = (...inputs) => {
    let valid = true;
    inputs.forEach(inp => {
      if (!inp) return;
      if (!inp.value.trim()) {
        markInvalid(inp);
        valid = false;
      } else {
        clearInvalid(inp);
      }
    });
    return valid;
  };

  // Clear invalid on input
  document.addEventListener('input', e => {
    if (e.target.classList.contains('invalid')) clearInvalid(e.target);
  });

  /* ===== TABS ===== */
  const setActiveTab = (tabId) => {
    document.querySelectorAll('.tab-item').forEach(t => {
      t.classList.toggle('active', t.dataset.tab === tabId || t.id === `tab-${tabId}-btn`);
    });
    document.querySelectorAll('.view').forEach(v => {
      v.classList.toggle('active', v.id === `view-${tabId}`);
    });
  };

  /* ===== PDF EXPORT ===== */
  const exportPDF = (title, period, rows) => {
    const win = window.open('', '_blank');
    if (!win) { toast('Permita pop-ups para exportar PDF', 'warning'); return; }

    const tableRows = rows.map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${r.tipo || ''}</td>
        <td>${r.matricula || ''}</td>
        <td>${r.colaborador || ''}</td>
        <td>${DB.formatDate(r.data)}</td>
        <td>${r.hora_inicio || ''}</td>
        <td>${r.hora_fim || ''}</td>
        <td><strong>${r.total_horas || ''}</strong></td>
      </tr>
    `).join('');

    win.document.write(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; font-size: 11px; padding: 20px; color: #1A202C; }
    .doc-header { margin-bottom: 16px; }
    .doc-header h1 { font-size: 14px; font-weight: 700; }
    .doc-header p { font-size: 10px; color: #555; margin-top: 3px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th { background: #1A202C; color: #fff; padding: 7px 10px; text-align: left; font-size: 10px; text-transform: uppercase; letter-spacing: .05em; }
    td { padding: 6px 10px; border-bottom: 1px solid #E2E6EB; }
    tr:nth-child(even) td { background: #F7F8FA; }
    strong { color: #0E9F6E; }
    .footer { margin-top: 16px; font-size: 9px; color: #888; }
  </style>
</head>
<body>
  <div class="doc-header">
    <h1>LISTA ATIVIDADES COMPLEMENTARES NP005 — ${title}</h1>
    <p>RATEIO MENSALISTAS · ${period}</p>
  </div>
  <table>
    <thead>
      <tr>
        <th>#</th><th>Tipo de Atividade</th><th>Matrícula</th><th>Colaborador</th>
        <th>Data</th><th>Hora Início</th><th>Hora Término</th><th>Total Horas</th>
      </tr>
    </thead>
    <tbody>${tableRows}</tbody>
  </table>
  <div class="footer">Gerado em ${new Date().toLocaleString('pt-BR')} · NP005 Sistema de Atividades Complementares</div>
  <script>window.onload = () => { window.print(); }<\/script>
</body>
</html>`);
    win.document.close();
  };

  /* ===== DOC EXPORT ===== */
  const exportDOC = (title, period, rows) => {
    const tableRows = rows.map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${r.tipo || ''}</td>
        <td>${r.matricula || ''}</td>
        <td>${r.colaborador || ''}</td>
        <td>${DB.formatDate(r.data)}</td>
        <td>${r.hora_inicio || ''}</td>
        <td>${r.hora_fim || ''}</td>
        <td><b>${r.total_horas || ''}</b></td>
      </tr>
    `).join('');

    const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="UTF-8">
<title>${title}</title>
<style>
  body { font-family: Arial, sans-serif; font-size: 11pt; }
  h1 { font-size: 13pt; margin-bottom: 4pt; }
  p { font-size: 9pt; color: #555; }
  table { border-collapse: collapse; width: 100%; margin-top: 12pt; }
  th { background: #1A202C; color: white; padding: 6pt; font-size: 9pt; text-align: left; }
  td { padding: 5pt; border: 1pt solid #ccc; font-size: 10pt; }
</style>
</head>
<body>
<h1>LISTA ATIVIDADES COMPLEMENTARES NP005 — ${title}</h1>
<p>RATEIO MENSALISTAS · ${period}</p>
<table>
  <thead>
    <tr>
      <th>#</th><th>Tipo de Atividade</th><th>Matrícula</th><th>Colaborador</th>
      <th>Data</th><th>Hora Início</th><th>Hora Término</th><th>Total Horas</th>
    </tr>
  </thead>
  <tbody>${tableRows}</tbody>
</table>
</body></html>`;

    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `atividades_${title.replace(/\s+/g,'_')}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return { openModal, closeModal, toast, confirm, validateRequired, setActiveTab, exportPDF, exportDOC };
})();
