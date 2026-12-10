import { FaEdit, FaTrash } from "react-icons/fa";
import Modal from "../../components/Modal/Modal";

function formatarData(data) {
  if (!data) return "—";

  const [ano, mes, dia] = String(data).slice(0, 10).split("-");
  return dia ? `${dia}/${mes}/${ano}` : data;
}

function formatarTurno(turno) {
  const turnos = {
    M: "Manhã",
    T: "Tarde",
    N: "Noite",
  };

  return turnos[String(turno).toUpperCase()] || turno || "—";
}

function formatarSala(sala) {
  return (
    [sala.numero, sala.nome]
      .filter((parte) => parte != null && parte !== "")
      .join(" - ") || "—"
  );
}

function agruparPeriodos(periodos) {
  const grupos = new Map();

  periodos.forEach((periodo) => {
    const dia = periodo.dia || "—";
    const referencia = periodo.referencia || "—";
    const chave = JSON.stringify([dia, referencia]);
    const grupo = grupos.get(chave) ?? { dia, referencia, numeros: [] };
    const numero = periodo.periodo;

    if (numero != null && !grupo.numeros.includes(String(numero))) {
      grupo.numeros.push(String(numero));
    }

    grupos.set(chave, grupo);
  });

  return Array.from(grupos.values()).map((grupo) => ({
    ...grupo,
    numeros: grupo.numeros.sort((a, b) => Number(a) - Number(b)),
  }));
}

function CampoInformacao({ label, children, className = "" }) {
  return (
    <div className={`campo ${className}`.trim()}>
      <strong>{label}:</strong>
      {children}
    </div>
  );
}

export default function ModalShowSolicitacao({
  solicitacao,
  close,
  edit,
  remove,
}) {
  const usuario = solicitacao.usuario;

  return (
    <Modal title="Detalhes da Solicitação" close={close}>
      <div className="conteudo">
        <div className="card atalhos">
          <h2>Ações:</h2>
          <div className="atalhos-buttons">
            <button type="button" onClick={edit} className="atalho-btn">
              <FaEdit /> Editar Solicitação
            </button>
            <button
              type="button"
              onClick={remove}
              className="atalho-btn vermelho"
            >
              <FaTrash /> Excluir Solicitação
            </button>
            <button type="button" onClick={close} className="atalho-btn">
              Fechar
            </button>
          </div>
        </div>

        <div className="card informacoes">
          <div className="informacoes-detalhes informacoes-detalhes--tres-colunas">
            <CampoInformacao label="Data">
              <p>{formatarData(solicitacao.data_solicitacao)}</p>
            </CampoInformacao>
            <CampoInformacao label="Responsável">
              <p>{usuario?.name || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="Via">
              <p>{solicitacao.via_solicitacao || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="Solicitante">
              <p>{solicitacao.solicitante || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="Departamento(s)">
              <p>
                {solicitacao.departamentos
                  ?.map((departamento) => departamento.nome)
                  .filter(Boolean)
                  .join(", ") || "—"}
              </p>
            </CampoInformacao>
            <CampoInformacao label="Motivo" className="campo--full">
              <p>{solicitacao.motivo || "—"}</p>
            </CampoInformacao>
          </div>
        </div>

        <div className="card informacoes">
          <div className="informacoes-detalhes informacoes-detalhes--quatro-colunas">
            <CampoInformacao label="Módulo">
              <p>{solicitacao.modulo || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="Semestre">
              <p>{solicitacao.semestre || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="Turno">
              <p>{formatarTurno(solicitacao.turno)}</p>
            </CampoInformacao>
            <CampoInformacao label="Disciplina">
              <p>{solicitacao.disciplina || "—"}</p>
            </CampoInformacao>
          </div>
        </div>

        {solicitacao.alteracao_professores?.length > 0 && (
          <div className="card informacoes">
            <table className="tabela tabela-detalhes">
              <thead>
                <tr>
                  <th scope="col">Professor</th>
                  <th scope="col">Situação</th>
                </tr>
              </thead>
              <tbody>
                {solicitacao.alteracao_professores.map((professor) => (
                  <tr key={professor.id}>
                    <td>{professor.nome_professor || "—"}</td>
                    <td>{professor.tipo_professor || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {solicitacao.salas?.length > 0 && (
          <div className="card informacoes">
            <table className="tabela tabela-detalhes">
              <thead>
                <tr>
                  <th scope="col">Sala</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Situação</th>
                </tr>
              </thead>
              <tbody>
                {solicitacao.salas.map((sala) => (
                  <tr key={sala.id}>
                    <td>{formatarSala(sala)}</td>
                    <td>{sala.tipo_sala || "—"}</td>
                    <td>{sala.tipo_vinculo || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {solicitacao.periodos?.length > 0 && (
          <div className="card informacoes">
            <table className="tabela tabela-detalhes">
              <thead>
                <tr>
                  <th scope="col">Dia da Semana</th>
                  <th scope="col">Período</th>
                  <th scope="col">Situação</th>
                </tr>
              </thead>
              <tbody>
                {agruparPeriodos(solicitacao.periodos).map((grupo) => (
                  <tr key={JSON.stringify([grupo.dia, grupo.referencia])}>
                    <td>{grupo.dia}</td>
                    <td>{grupo.numeros.join(", ") || "—"}</td>
                    <td>{grupo.referencia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="card informacoes">
          <div className="informacoes-detalhes informacoes-detalhes--status">
            <CampoInformacao label="Time Table">
              <p>{solicitacao.alteracao_time_table || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="SUAP">
              <p>{solicitacao.alteracao_suap || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="Site">
              <p>{solicitacao.alteracao_site || "—"}</p>
            </CampoInformacao>
            <CampoInformacao label="Status">
              <p>{solicitacao.status || "—"}</p>
            </CampoInformacao>
          </div>
        </div>

      </div>
    </Modal>
  );
}
