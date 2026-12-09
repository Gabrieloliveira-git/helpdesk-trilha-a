// Regras compartilhadas entre o terminal e a interface web.
class ErroDeAtendimento extends Error {
  constructor(message, status = 400, code = 'VALIDACAO') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const PRIORIDADES = ['BAIXA', 'MEDIA', 'ALTA', 'CRITICA'];

// Palavras-chave usadas na sugestão automática. O texto é comparado em
// minúsculas e sem acentos. A primeira faixa que casar vence (da mais grave
// para a mais leve); se nenhuma casar, a prioridade é MEDIA.
const PALAVRAS_CRITICAS = [
  'fora do ar',
  'indisponivel',
  'servidor caiu',
  'sistema caiu',
  'ataque',
  'invasao',
  'vazamento',
  'perda de dados',
  'ransomware'
];

const PALAVRAS_ALTAS = [
  'urgente',
  'sem acesso',
  'perdi acesso',
  'nao consigo',
  'nao funciona',
  'parado',
  'bloqueado',
  'travou'
];

const PALAVRAS_BAIXAS = [
  'duvida',
  'como faco',
  'sugestao',
  'informacao',
  'solicitacao'
];

function normalizarTexto(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function contemAlguma(texto, palavras) {
  return palavras.some(palavra => texto.includes(palavra));
}

// Sugere a prioridade de um chamado a partir do título e da descrição.
function sugerirPrioridade(titulo, descricao) {
  const texto = normalizarTexto(titulo) + ' ' + normalizarTexto(descricao);
  if (contemAlguma(texto, PALAVRAS_CRITICAS)) return 'CRITICA';
  if (contemAlguma(texto, PALAVRAS_ALTAS)) return 'ALTA';
  if (contemAlguma(texto, PALAVRAS_BAIXAS)) return 'BAIXA';
  return 'MEDIA';
}

// Se a prioridade vier informada, valida; se não vier, usa a sugestão.
function definirPrioridade(informada, titulo, descricao) {
  if (informada === undefined || informada === null || informada === '') {
    return sugerirPrioridade(titulo, descricao);
  }
  const prioridade = String(informada).trim().toUpperCase();
  if (!PRIORIDADES.includes(prioridade)) {
    throw new ErroDeAtendimento(
      'Prioridade deve ser uma destas: ' + PRIORIDADES.join(', ') + '.'
    );
  }
  return prioridade;
}

function textoObrigatorio(valor, campo, limite = 20000) {
  if (typeof valor !== 'string' || !valor.trim() || valor.length > limite) {
    throw new ErroDeAtendimento(campo + ' deve ser preenchido (até ' + limite + ' caracteres).');
  }
  return valor.trim();
}

async function abrirChamado(db, dados) {
  const email = textoObrigatorio(dados.email, 'Autor', 320);
  const nome = textoObrigatorio(dados.categoria, 'Categoria', 120);
  const titulo = textoObrigatorio(dados.titulo, 'Título', 200);
  const descricao = textoObrigatorio(dados.descricao, 'Descrição');
  const prioridade = definirPrioridade(dados.prioridade, titulo, descricao);
  return db.chamado.create({
    data: {
      titulo,
      descricao,
      prioridade,
      autor: { connect: { email } },
      categoria: { connect: { nome } },
      eventos: {
        create: { status: 'ABERTO', usuario: { connect: { email } } }
      }
    }
  });
}

async function resolverChamado(db, id, dados, simularFalha = false) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new ErroDeAtendimento('Use um ID inteiro positivo.');
  }
  const email = textoObrigatorio(dados.email, 'Responsável', 320);
  const solucao = textoObrigatorio(dados.solucao, 'Solução');
  return db.$transaction(async tx => {
    const usuario = await tx.usuario.findUniqueOrThrow({ where: { email } });
    const alteracao = await tx.chamado.updateMany({
      where: { id, status: 'ABERTO' },
      data: { status: 'RESOLVIDO', solucao }
    });
    if (alteracao.count !== 1) {
      throw new ErroDeAtendimento('Chamado inexistente ou já resolvido.', 409);
    }
    if (simularFalha) {
      throw new ErroDeAtendimento(
        'Falha de demonstração após atualizar o chamado. Transação revertida.',
        409,
        'TRANSACAO_REVERTIDA'
      );
    }
    await tx.historicoStatus.create({
      data: { chamadoId: id, usuarioId: usuario.id, status: 'RESOLVIDO' }
    });
    return { id };
  }, { maxWait: 10000, timeout: 10000 });
}

module.exports = {
  abrirChamado,
  resolverChamado,
  sugerirPrioridade,
  PRIORIDADES,
  ErroDeAtendimento
};