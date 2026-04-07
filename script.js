const colaboradores = {
  manual: {
    nome: '',
    cargo: '',
    salarioBase: 0,
    assiduidadePercentual: 0
  },
  antonia: {
    nome: 'Antonia Gonçalves de Freitas',
    cargo: 'Serviços gerais',
    salarioBase: 1698.06,
    assiduidadePercentual: 0
  },
  eva: {
    nome: 'Eva cheilar Rodrigues da Fe',
    cargo: 'Pizzaiolo (a)',
    salarioBase: 2000,
    assiduidadePercentual: 10
  },
  luzeny: {
    nome: 'Luzeny coutrim Martins Silva',
    cargo: 'Cozinheiro (a)',
    salarioBase: 1934.68,
    assiduidadePercentual: 10
  },
  michelleny: {
    nome: 'Michelleny Lucena Santos',
    cargo: 'Atendente (a)',
    salarioBase: 2000,
    assiduidadePercentual: 0
  },
  valdo: {
    nome: 'Valdo de Souza Ferreira',
    cargo: 'Entregador',
    salarioBase: 1518,
    assiduidadePercentual: 30
  },
  leticia: {
    nome: 'Leticia leite da Silva',
    cargo: 'Aux. de cozinha',
    salarioBase: 1820,
    assiduidadePercentual: 10
  }
};

const fields = [
  'empresa',
  'telefone',
  'endereco',
  'colaboradorPreset',
  'nome',
  'matricula',
  'cpf',
  'cargo',
  'competencia',
  'admissao',
  'salarioBase',
  'assiduidadePercentual',
  'feriado',
  'outrosProventos',
  'inss',
  'outrosDescontos'
];

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

function getValue(id) {
  return document.getElementById(id).value;
}

function setValue(id, value) {
  document.getElementById(id).value = value;
}

function getNumber(id) {
  return Number(getValue(id) || 0);
}

function formatMoney(value) {
  return currency.format(Number(value || 0));
}

function formatPercent(value) {
  return `${Number(value || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  })}%`;
}

function formatMonth(monthValue) {
  if (!monthValue) return '---';
  const [year, month] = monthValue.split('-');
  return `${month}/${year}`;
}

function formatDate(dateValue) {
  if (!dateValue) return '---';
  const [year, month, day] = dateValue.split('-');
  return `${day}/${month}/${year}`;
}

function applyPreset() {
  const presetKey = getValue('colaboradorPreset');
  const preset = colaboradores[presetKey] || colaboradores.manual;

  setValue('nome', preset.nome);
  setValue('cargo', preset.cargo);
  setValue('salarioBase', preset.salarioBase);
  setValue('assiduidadePercentual', preset.assiduidadePercentual);

  updatePreview();
}

function holeriteTemplate(viaLabel, data) {
  return `
    <section class="holerite">
      <div class="holerite-header">
        <div class="company-block">
          <h3>${data.empresa}</h3>
          <p><strong>Telefone:</strong> ${data.telefone}</p>
          <p><strong>Endereço:</strong> ${data.endereco}</p>
          <p><strong>Recibo de Pagamento de Salário</strong></p>
        </div>
        <div class="via-tag">${viaLabel}</div>
      </div>

      <div class="meta-grid">
        <div><strong>Funcionário:</strong><br>${data.nome}</div>
        <div><strong>Matrícula:</strong><br>${data.matricula}</div>
        <div><strong>CPF:</strong><br>${data.cpf}</div>
        <div><strong>Cargo:</strong><br>${data.cargo}</div>
        <div><strong>Competência:</strong><br>${data.competencia}</div>
        <div><strong>Admissão:</strong><br>${data.admissao}</div>
      </div>

      <table class="holerite-table">
        <thead>
          <tr>
            <th>Descrição</th>
            <th class="right">Proventos</th>
            <th class="right">Descontos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Salário base</td>
            <td class="right">${formatMoney(data.salarioBase)}</td>
            <td class="right">-</td>
          </tr>
          <tr>
            <td>Assiduidade (${formatPercent(data.assiduidadePercentual)})</td>
            <td class="right">${formatMoney(data.assiduidadeValor)}</td>
            <td class="right">-</td>
          </tr>
          <tr>
            <td>Feriado</td>
            <td class="right">${formatMoney(data.feriado)}</td>
            <td class="right">-</td>
          </tr>
          <tr>
            <td>Outros proventos</td>
            <td class="right">${formatMoney(data.outrosProventos)}</td>
            <td class="right">-</td>
          </tr>
          <tr>
            <td>INSS</td>
            <td class="right">-</td>
            <td class="right">${formatMoney(data.inss)}</td>
          </tr>
          <tr>
            <td>Outros descontos</td>
            <td class="right">-</td>
            <td class="right">${formatMoney(data.outrosDescontos)}</td>
          </tr>
        </tbody>
      </table>

      <div class="summary-box">
        <div>
          Total de proventos
          <strong>${formatMoney(data.totalProventos)}</strong>
        </div>
        <div>
          Total de descontos
          <strong>${formatMoney(data.totalDescontos)}</strong>
        </div>
        <div>
          Líquido a receber
          <strong>${formatMoney(data.liquido)}</strong>
        </div>
      </div>

      <div class="signature-row">
        <div class="signature-line">Assinatura do empregador</div>
        <div class="signature-line">Assinatura do colaborador</div>
      </div>
    </section>
  `;
}

function updatePreview() {
  const salarioBase = getNumber('salarioBase');
  const assiduidadePercentual = getNumber('assiduidadePercentual');
  const feriado = getNumber('feriado');
  const outrosProventos = getNumber('outrosProventos');
  const inss = getNumber('inss');
  const outrosDescontos = getNumber('outrosDescontos');

  const assiduidadeValor = salarioBase * (assiduidadePercentual / 100);
  const totalProventos = salarioBase + assiduidadeValor + feriado + outrosProventos;
  const totalDescontos = inss + outrosDescontos;
  const liquido = totalProventos - totalDescontos;

  const data = {
    empresa: getValue('empresa').trim() || 'Doce mistura',
    telefone: getValue('telefone').trim() || '62 3573-2354',
    endereco: getValue('endereco').trim() || 'Avenida Berlim Qd 50 Lt 1 n34',
    nome: getValue('nome').trim() || 'Sem nome',
    matricula: getValue('matricula').trim() || '---',
    cpf: getValue('cpf').trim() || '---',
    cargo: getValue('cargo').trim() || '---',
    competencia: formatMonth(getValue('competencia')),
    admissao: formatDate(getValue('admissao')),
    salarioBase,
    assiduidadePercentual,
    assiduidadeValor,
    feriado,
    outrosProventos,
    inss,
    outrosDescontos,
    totalProventos,
    totalDescontos,
    liquido
  };

  document.getElementById('sheet').innerHTML = [
    holeriteTemplate('1ª via - Empregador', data),
    '<div class="cut-line"><span>✂ Corte aqui</span></div>',
    holeriteTemplate('2ª via - Colaborador', data)
  ].join('');
}

fields.forEach((id) => {
  const element = document.getElementById(id);
  const eventName = element.tagName === 'SELECT' ? 'change' : 'input';
  element.addEventListener(eventName, updatePreview);
});

document.getElementById('colaboradorPreset').addEventListener('change', applyPreset);
document.getElementById('atualizarBtn').addEventListener('click', updatePreview);
document.getElementById('pdfBtn').addEventListener('click', () => {
  updatePreview();
  window.print();
});

applyPreset();
