const EVENT_01_HEADERS = [
        "evento",
        "protocolo",
        "tipoProtocolo",
        "protocoloOrigem",
        "idTipoOcorrencia",
        "descricaoTipoOcorrencia",
        "idAtendente",
        "nomeAtendente",
        "idAssunto",
        "descricaoAssunto",
        "idStatus",
        "descricaoStatus",
        "identificadorSolicitante",
        "nomeSolicitante",
        "identificadorBeneficiario",
        "nomeBeneficiario",
        "numeroContrato",
        "idFuncionalidade",
        "descricaoFuncionalidade",
        "dataRegistro",
        "dataUltimaAtualizacao",
        "dataVencimentoSla",
        "dataEncerrado",
        "idTemplateSolicitacao",
        "descricaoTemplateSolicitacao",
        "aplicacao",
        "instanciaAplicacao",
        "modo",
        "estado",
        "canalAtendimento",
        "naturezaAtendimento"
    ];

const EVENT_02_HEADERS = [
        "evento",
        "protocolo",
        "acao",
        "bot",
        "idAtendenteOrigem",
        "descricaoAtendenteOrigem",
        "idAtendenteDestino",
        "descricaoAtendenteDestino",
        "dataInicio",
        "dataFim",
        "idFilaAtendimento",
        "descricaoFilaAtendimento"
];

const EVENT_03_HEADERS = [
    "evento",
    "protocolo",
    "idAtendente",
    "descricaoAtendente",
    "idStatusAnterior",
    "descricaoStatusAnterior",
    "idStatusAtribuido",
    "descricaoStatusAtribuido",
    "estadoAnterior",
    "estadoAtribuido",
    "dataInicioAtendimento",
    "dataFimAtendimento",
    "desfechoTexto",
    "desfechoAnexoUrl",
    "desfechoIdMotivo",
    "desfechoDescricaoMotivo",
    "resolvido",
    "exibeOcorrencia",
    "exibeOcorrenciaHistoricoCliente",
    "unkhowField01",
    "unkhowField02"
];

const EVENT_04_HEADERS = [
  "evento",
  "protocolo",
  "idAtendente",
  "resultadoNps",
  "dataEnvioPesquisa",
  "dataRespostaPesquisa",
  "campoSemNome1",
  "atendimentoResolvido",
  "respostaNps",
  "comentarioNps"
];

const EVENT_05_HEADERS = [
  "evento",
  "protocolo",
  "idPrimeiroAtendenteHumano",
  "idUltimoAtendenteHumano",
  "tempoPrimeiraResposta",
  "tempoMedioRespostas",
  "tempoTotalAtendimento"
];

module.exports = {
    EVENT_01_HEADERS, 
    EVENT_02_HEADERS, 
    EVENT_03_HEADERS, 
    EVENT_04_HEADERS, 
    EVENT_05_HEADERS
}