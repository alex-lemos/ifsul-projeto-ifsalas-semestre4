import SelecaoMultipla from "./SelecaoMultipla";

function Campo({ id, label, className = "", children }) {
  return (
    <div className={`form-field ${className}`.trim()}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default function CamposBasicosSolicitacao({
  formData,
  usuario,
  departamentos,
  onChange,
  onDepartamentosChange,
}) {
  const departamentosSelecionados = departamentos.filter((departamento) =>
    formData.departamentos.includes(Number(departamento.id)),
  );
  const resumoDepartamentos =
    departamentosSelecionados.length === 0
      ? "Selecione"
      : departamentosSelecionados.length <= 2
        ? departamentosSelecionados
            .map((departamento) => departamento.nome)
            .join(", ")
        : `${departamentosSelecionados.length} departamentos`;

  return (
    <>
      <section
        className="form-section form-section--grid"
        aria-label="Identificação"
      >
        <Campo
          id="solicitacao-data"
          label="Data"
          className="form-field--third"
        >
          <input
            id="solicitacao-data"
            type="date"
            value={formData.data_solicitacao}
            readOnly
          />
        </Campo>

        <Campo
          id="solicitacao-responsavel"
          label="Responsável"
          className="form-field--third"
        >
          <input
            id="solicitacao-responsavel"
            type="text"
            value={usuario?.name || ""}
            readOnly
          />
        </Campo>

        <Campo
          id="solicitacao-via"
          label="Via de solicitação"
          className="form-field--third form-field--via"
        >
          <select
            id="solicitacao-via"
            name="via_solicitacao"
            value={formData.via_solicitacao}
            onChange={onChange}
            required
          >
            <option value="">Selecione</option>
            <option value="WHATSAPP">WhatsApp</option>
            <option value="EMAIL">Email</option>
            <option value="PRESENCIAL">Presencial</option>
            <option value="MEMORANDO">Memorando</option>
            <option value="TELEFONE">Telefone</option>
          </select>
        </Campo>

        <Campo
          id="solicitacao-solicitante"
          label="Solicitante"
          className="form-field--four-ninths"
        >
          <input
            id="solicitacao-solicitante"
            type="text"
            name="solicitante"
            maxLength="100"
            value={formData.solicitante}
            onChange={onChange}
            required
          />
        </Campo>

        <div className="form-field form-field--five-ninths">
          <span className="form-field-label">Departamento(s)</span>
          <SelecaoMultipla
            ariaLabel={`Departamentos: ${resumoDepartamentos}`}
            resumo={resumoDepartamentos}
            valoresSelecionados={formData.departamentos}
            opcoes={departamentos.map((departamento) => ({
              valor: Number(departamento.id),
              rotulo: departamento.nome,
            }))}
            mensagemVazia="Nenhum departamento disponível."
            onChange={onDepartamentosChange}
          />
        </div>

        <Campo
          id="solicitacao-motivo"
          label="Motivo"
          className="form-field--full"
        >
          <textarea
            id="solicitacao-motivo"
            name="motivo"
            value={formData.motivo}
            onChange={onChange}
            required
          />
        </Campo>
      </section>

      <section
        className="form-section form-section--grid"
        aria-label="Dados acadêmicos"
      >
        <Campo
          id="solicitacao-modulo"
          label="Módulo"
          className="form-field--third"
        >
          <select
            id="solicitacao-modulo"
            name="modulo"
            value={formData.modulo}
            onChange={onChange}
            required
          >
            <option value="">Selecione</option>
            <option value="INTEGRADO">Integrado</option>
            <option value="CONCOMITANTE">Concomitante</option>
            <option value="SUBSEQUENTE">Subsequente</option>
            <option value="SUPERIOR">Superior</option>
            <option value="EJA">EJA</option>
          </select>
        </Campo>

        <Campo
          id="solicitacao-semestre"
          label="Semestre"
          className="form-field--third"
        >
          <select
            id="solicitacao-semestre"
            name="semestre"
            value={formData.semestre}
            onChange={onChange}
            required
          >
            <option value="">Selecione</option>
            {Array.from({ length: 10 }, (_, indice) => String(indice + 1)).map(
              (semestre) => (
                <option key={semestre} value={semestre}>
                  {semestre}
                </option>
              ),
            )}
            <option value="OP">OP</option>
          </select>
        </Campo>

        <Campo
          id="solicitacao-turno"
          label="Turno"
          className="form-field--third"
        >
          <select
            id="solicitacao-turno"
            name="turno"
            value={formData.turno}
            onChange={onChange}
            required
          >
            <option value="">Selecione</option>
            <option value="M">Manhã</option>
            <option value="T">Tarde</option>
            <option value="N">Noite</option>
          </select>
        </Campo>

        <Campo
          id="solicitacao-disciplina"
          label="Disciplina"
          className="form-field--five-ninths"
        >
          <input
            id="solicitacao-disciplina"
            type="text"
            name="disciplina"
            maxLength="100"
            value={formData.disciplina}
            onChange={onChange}
            required
          />
        </Campo>
      </section>
    </>
  );
}
