import SelecaoMultipla from "./SelecaoMultipla";

const diasSemana = [
  ["SEG", "Segunda"],
  ["TER", "Terça"],
  ["QUA", "Quarta"],
  ["QUI", "Quinta"],
  ["SEX", "Sexta"],
];
const opcoesPeriodos = Array.from({ length: 18 }, (_, indice) => {
  const valor = String(indice + 1);
  return { valor, rotulo: valor };
});
const alteracoesTecnicas = [
  ["alteracao_time_table", "Alteração TimeTable"],
  ["alteracao_suap", "Alteração SUAP"],
  ["alteracao_site", "Atualização no site"],
];

function resumoSelecaoPeriodos(periodos) {
  if (periodos.length === 0) {
    return "Selecione";
  }

  return periodos.length <= 3
    ? periodos.join(", ")
    : `${periodos.length} períodos`;
}

function ListaRepetivel({
  itens,
  nome,
  classe,
  rotuloAdicionar,
  rotuloRemover,
  criarItem,
  onAdicionar,
  onRemover,
  renderizarItem,
}) {
  return (
    <>
      <div className="form-repeat-list">
        {itens.map((item, indice) => (
          <div className={`form-repeat-item ${classe}`} key={indice}>
            {renderizarItem(item, indice)}
            <button
              type="button"
              className="atalho-btn vermelho"
              disabled={itens.length === 1}
              onClick={() => onRemover(nome, indice)}
              aria-label={`Remover ${rotuloRemover} ${indice + 1}`}
            >
              Remover
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="atalho-btn form-add-button"
        onClick={() => onAdicionar(nome, criarItem())}
      >
        {rotuloAdicionar}
      </button>
    </>
  );
}

export default function CamposAlteracoesSolicitacao({
  formData,
  salas,
  onArrayChange,
  onAdicionar,
  onRemover,
  onTecnicaChange,
}) {
  return (
    <>
      <section
        className="form-section form-section--alteracoes"
        aria-label="Alterações"
      >
        <div className="form-subsection">
          <h4>Professor(a)</h4>
          <ListaRepetivel
            itens={formData.alteracao_professores}
            nome="alteracao_professores"
            classe="form-repeat-item--professor"
            rotuloAdicionar="Adicionar professor"
            rotuloRemover="professor"
            criarItem={() => ({
              nome_professor: "",
              tipo_professor: "ATUAL",
            })}
            onAdicionar={onAdicionar}
            onRemover={onRemover}
            renderizarItem={(professor, indice) => (
              <>
                <input
                  id={`solicitacao-professor-${indice}`}
                  type="text"
                  value={professor.nome_professor}
                  aria-label={`Nome do professor ${indice + 1}`}
                  required={Boolean(professor.nome_professor.trim())}
                  onChange={(event) =>
                    onArrayChange(
                      "alteracao_professores",
                      indice,
                      "nome_professor",
                      event.target.value,
                    )
                  }
                />
                <select
                  id={`solicitacao-professor-tipo-${indice}`}
                  value={professor.tipo_professor}
                  aria-label={`Tipo de professor ${indice + 1}`}
                  onChange={(event) =>
                    onArrayChange(
                      "alteracao_professores",
                      indice,
                      "tipo_professor",
                      event.target.value,
                    )
                  }
                >
                  <option value="ATUAL">Atual</option>
                  <option value="NOVO">Novo</option>
                </select>
              </>
            )}
          />
        </div>

        <div className="form-subsection">
          <h4>Salas e laboratórios</h4>
          <ListaRepetivel
            itens={formData.salas}
            nome="salas"
            classe="form-repeat-item--sala"
            rotuloAdicionar="Adicionar sala"
            rotuloRemover="sala"
            criarItem={() => ({ sala_id: "", tipo_vinculo: "ATUAL" })}
            onAdicionar={onAdicionar}
            onRemover={onRemover}
            renderizarItem={(sala, indice) => (
              <>
                <select
                  id={`solicitacao-sala-${indice}`}
                  value={sala.sala_id}
                  aria-label={`Sala ou laboratório ${indice + 1}`}
                  required={Boolean(sala.sala_id)}
                  onChange={(event) =>
                    onArrayChange(
                      "salas",
                      indice,
                      "sala_id",
                      event.target.value,
                    )
                  }
                >
                  <option value="">Selecione</option>
                  {salas.map((opcaoSala) => (
                    <option key={opcaoSala.id} value={opcaoSala.id}>
                      {opcaoSala.numero}
                      {opcaoSala.nome ? ` - ${opcaoSala.nome}` : ""}
                    </option>
                  ))}
                </select>
                <select
                  id={`solicitacao-sala-vinculo-${indice}`}
                  value={sala.tipo_vinculo}
                  aria-label={`Vínculo da sala ${indice + 1}`}
                  onChange={(event) =>
                    onArrayChange(
                      "salas",
                      indice,
                      "tipo_vinculo",
                      event.target.value,
                    )
                  }
                >
                  <option value="ATUAL">Atual</option>
                  <option value="NOVA">Nova</option>
                </select>
              </>
            )}
          />
        </div>

        <div className="form-subsection">
          <h4>Dia e período</h4>
          <ListaRepetivel
            itens={formData.periodos}
            nome="periodos"
            classe="form-repeat-item--periodo"
            rotuloAdicionar="Adicionar dia e período"
            rotuloRemover="período"
            criarItem={() => ({
              dia: "",
              referencia: "ATUAL",
              periodo: [],
            })}
            onAdicionar={onAdicionar}
            onRemover={onRemover}
            renderizarItem={(periodo, indice) => (
              <>
                <select
                  id={`solicitacao-dia-${indice}`}
                  value={periodo.dia}
                  aria-label={`Dia ${indice + 1}`}
                  required={Boolean(periodo.dia || periodo.periodo.length)}
                  onChange={(event) =>
                    onArrayChange(
                      "periodos",
                      indice,
                      "dia",
                      event.target.value,
                    )
                  }
                >
                  <option value="">Selecione</option>
                  {diasSemana.map(([valor, rotulo]) => (
                    <option key={valor} value={valor}>
                      {rotulo}
                    </option>
                  ))}
                </select>
                <SelecaoMultipla
                  className="form-multiselect--periodos"
                  ariaLabel={`Períodos ${indice + 1}: ${resumoSelecaoPeriodos(
                    periodo.periodo,
                  )}`}
                  resumo={resumoSelecaoPeriodos(periodo.periodo)}
                  valoresSelecionados={periodo.periodo}
                  opcoes={opcoesPeriodos}
                  mensagemVazia=""
                  onChange={(valores) =>
                    onArrayChange("periodos", indice, "periodo", valores)
                  }
                />
                <select
                  id={`solicitacao-periodo-ref-${indice}`}
                  value={periodo.referencia}
                  aria-label={`Referência do período ${indice + 1}`}
                  onChange={(event) =>
                    onArrayChange(
                      "periodos",
                      indice,
                      "referencia",
                      event.target.value,
                    )
                  }
                >
                  <option value="ATUAL">Atual</option>
                  <option value="NOVO">Novo</option>
                </select>
              </>
            )}
          />
        </div>
      </section>

      <section
        className="form-section form-section--tecnicas"
        aria-label="Alterações técnicas"
      >
        {alteracoesTecnicas.map(([campo, rotulo]) => (
          <label className="form-checkbox" key={campo}>
            <input
              type="checkbox"
              checked={formData[campo] === "CONCLUIDO"}
              onChange={(event) =>
                onTecnicaChange(campo, event.target.checked)
              }
            />
            {rotulo}
          </label>
        ))}
      </section>
    </>
  );
}
