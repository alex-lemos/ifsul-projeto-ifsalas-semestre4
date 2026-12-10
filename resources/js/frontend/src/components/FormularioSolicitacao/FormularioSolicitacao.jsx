import { useEffect, useRef, useState } from "react";
import { FaSave, FaTrash } from "react-icons/fa";
import { useAuth } from "../../contexts/Auth";
import { useDados } from "../../contexts/Dados";
import CamposAlteracoesSolicitacao from "./CamposAlteracoesSolicitacao";
import CamposBasicosSolicitacao from "./CamposBasicosSolicitacao";
import "./FormularioSolicitacao.css";

function dataAtual() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function criarDadosIniciais(solicitacao) {
  const dadosIniciais = {
    data_solicitacao: dataAtual(),
    status: "PENDENTE",
    via_solicitacao: "",
    solicitante: "",
    motivo: "",
    modulo: "",
    semestre: "",
    turno: "",
    disciplina: "",
    alteracao_time_table: "PENDENTE",
    alteracao_suap: "PENDENTE",
    alteracao_site: "PENDENTE",
    salas: [{ sala_id: "", tipo_vinculo: "ATUAL" }],
    departamentos: [],
    alteracao_professores: [{ nome_professor: "", tipo_professor: "ATUAL" }],
    periodos: [{ dia: "", referencia: "ATUAL", periodo: [] }],
  };

  if (!solicitacao) {
    return dadosIniciais;
  }

  const periodosPorDiaReferencia = new Map();
  for (const periodo of solicitacao.periodos ?? []) {
    const dia = periodo.dia ?? "";
    const referencia = String(periodo.referencia || "ATUAL").toUpperCase();
    const chave = `${dia}:${referencia}`;
    const item = periodosPorDiaReferencia.get(chave) ?? {
      dia,
      referencia,
      periodo: [],
    };

    const valores = Array.isArray(periodo.periodo)
      ? periodo.periodo
      : [periodo.periodo];
    for (const valor of valores) {
      if (
        valor != null &&
        valor !== "" &&
        !item.periodo.includes(String(valor))
      ) {
        item.periodo.push(String(valor));
      }
    }

    periodosPorDiaReferencia.set(chave, item);
  }

  const departamentos = (solicitacao.departamentos ?? [])
    .map((departamento) =>
      Number(
        typeof departamento === "object"
          ? departamento.departamento_id ?? departamento.id
          : departamento,
      ),
    )
    .filter(Number.isFinite);

  return {
    ...dadosIniciais,
    data_solicitacao: String(
      solicitacao.data_solicitacao ?? dadosIniciais.data_solicitacao,
    ).slice(0, 10),
    status: String(solicitacao.status || dadosIniciais.status).toUpperCase(),
    via_solicitacao: String(solicitacao.via_solicitacao || "").toUpperCase(),
    solicitante: solicitacao.solicitante || "",
    motivo: solicitacao.motivo || "",
    modulo: String(solicitacao.modulo || "").toUpperCase(),
    semestre: String(solicitacao.semestre || ""),
    turno: String(solicitacao.turno || "").toUpperCase(),
    disciplina: solicitacao.disciplina || "",
    alteracao_time_table: String(
      solicitacao.alteracao_time_table || "PENDENTE",
    ).toUpperCase(),
    alteracao_suap: String(
      solicitacao.alteracao_suap || "PENDENTE",
    ).toUpperCase(),
    alteracao_site: String(
      solicitacao.alteracao_site || "PENDENTE",
    ).toUpperCase(),
    salas: solicitacao.salas?.length
      ? solicitacao.salas.map((sala) => ({
          sala_id: String(sala.sala_id ?? sala.id ?? ""),
          tipo_vinculo: String(sala.tipo_vinculo || "ATUAL").toUpperCase(),
        }))
      : dadosIniciais.salas,
    departamentos,
    alteracao_professores: solicitacao.alteracao_professores?.length
      ? solicitacao.alteracao_professores.map((professor) => ({
          nome_professor: professor.nome_professor || "",
          tipo_professor: String(
            professor.tipo_professor || "ATUAL",
          ).toUpperCase(),
        }))
      : dadosIniciais.alteracao_professores,
    periodos: periodosPorDiaReferencia.size
      ? Array.from(periodosPorDiaReferencia.values())
      : dadosIniciais.periodos,
  };
}

export default function FormularioSolicitacao({
  onSubmit,
  initialData,
  modo = "criar",
}) {
  const { departamentos, salas, carregando, erro: erroDados } = useDados();
  const { usuario } = useAuth();
  const [formData, setFormData] = useState(() =>
    criarDadosIniciais(initialData),
  );
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  const formularioRef = useRef(null);
  const editando = modo === "editar";

  useEffect(() => {
    const fecharSeletoresAoClicarFora = (event) => {
      formularioRef.current
        ?.querySelectorAll(".form-multiselect[open]")
        .forEach((seletor) => {
          if (!seletor.contains(event.target)) {
            seletor.open = false;
          }
        });
    };

    document.addEventListener("pointerdown", fecharSeletoresAoClicarFora);
    return () =>
      document.removeEventListener("pointerdown", fecharSeletoresAoClicarFora);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((atual) => ({ ...atual, [name]: value }));
  };

  const handleArrayChange = (nome, indice, campo, valor) => {
    setFormData((atual) => ({
      ...atual,
      [nome]: atual[nome].map((item, index) =>
        index === indice ? { ...item, [campo]: valor } : item,
      ),
    }));
  };

  const handleArrayAdd = (nome, item) => {
    setFormData((atual) => ({
      ...atual,
      [nome]: [...atual[nome], item],
    }));
  };

  const handleArrayRemove = (nome, indice) => {
    setFormData((atual) => ({
      ...atual,
      [nome]: atual[nome].filter((_, index) => index !== indice),
    }));
  };

  const handleDepartamentosChange = (departamentos) => {
    setFormData((atual) => ({ ...atual, departamentos }));
  };

  const handleTecnicaChange = (campo, concluida) => {
    setFormData((atual) => ({
      ...atual,
      [campo]: concluida ? "CONCLUIDO" : "PENDENTE",
    }));
  };

  const criarPayload = () => ({
    data_solicitacao: formData.data_solicitacao,
    via_solicitacao: formData.via_solicitacao,
    solicitante: formData.solicitante.trim(),
    motivo: formData.motivo.trim(),
    modulo: formData.modulo,
    semestre: formData.semestre,
    turno: formData.turno,
    disciplina: formData.disciplina.trim(),
    alteracao_time_table: formData.alteracao_time_table,
    alteracao_suap: formData.alteracao_suap,
    alteracao_site: formData.alteracao_site,
    status: formData.status,
    salas: formData.salas
      .filter((sala) => sala.sala_id !== "")
      .map((sala) => ({
        sala_id: Number(sala.sala_id),
        tipo_vinculo: sala.tipo_vinculo,
      })),
    departamentos: formData.departamentos.map((departamentoId) => ({
      departamento_id: departamentoId,
    })),
    alteracao_professores: formData.alteracao_professores
      .map((professor) => ({
        nome_professor: professor.nome_professor.trim(),
        tipo_professor: professor.tipo_professor,
      }))
      .filter((professor) => professor.nome_professor),
    periodos: formData.periodos.flatMap((periodo) =>
      periodo.dia
        ? periodo.periodo.map((numeroPeriodo) => ({
            dia: periodo.dia,
            referencia: periodo.referencia,
            periodo: Number(numeroPeriodo),
          }))
        : [],
    ),
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro("");

    const periodoIncompleto = formData.periodos.some(
      (periodo) => Boolean(periodo.dia) !== Boolean(periodo.periodo.length),
    );
    if (periodoIncompleto) {
      setErro("Selecione o dia e pelo menos um período, ou deixe ambos vazios.");
      return;
    }

    setSalvando(true);
    try {
      await onSubmit(criarPayload());
    } catch (error) {
      const primeiroErroValidacao = error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat()[0]
        : null;

      setErro(
        error.response?.data?.message ||
          primeiroErroValidacao ||
          error.message ||
          "Não foi possível salvar a solicitação.",
      );
    } finally {
      setSalvando(false);
    }
  };

  const handleReset = () => {
    setFormData(criarDadosIniciais(editando ? initialData : undefined));
    setErro("");
  };

  return (
    <form
      ref={formularioRef}
      className="form-container form-solicitacao"
      onSubmit={handleSubmit}
    >
      <CamposBasicosSolicitacao
        formData={formData}
        usuario={initialData?.usuario ?? usuario}
        departamentos={departamentos}
        onChange={handleChange}
        onDepartamentosChange={handleDepartamentosChange}
      />

      <CamposAlteracoesSolicitacao
        formData={formData}
        salas={salas}
        onArrayChange={handleArrayChange}
        onAdicionar={handleArrayAdd}
        onRemover={handleArrayRemove}
        onTecnicaChange={handleTecnicaChange}
      />

      <section className="form-section form-section--status" aria-label="Status">
        <div className="form-field">
          <label htmlFor="solicitacao-status">Status da solicitação</label>
          <select
            id="solicitacao-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="PENDENTE">Pendente</option>
            <option value="CONCLUIDO">Concluído</option>
            <option value="CANCELADO">Cancelado</option>
          </select>
        </div>
      </section>

      {carregando && <p role="status">Carregando salas e departamentos...</p>}
      {erroDados && (
        <p role="alert" className="form-error">
          Não foi possível carregar salas e departamentos. {erroDados.message}
        </p>
      )}
      {erro && (
        <p role="alert" className="form-error">
          {erro}
        </p>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="atalho-btn verde"
          disabled={salvando}
        >
          <FaSave />
          {salvando
            ? "Salvando..."
            : editando
              ? "Atualizar solicitação"
              : "Salvar solicitação"}
        </button>
        <button
          type="button"
          className={`atalho-btn ${editando ? "verde" : "vermelho"}`}
          onClick={handleReset}
          disabled={salvando}
        >
          <FaTrash />
          {editando ? "Desfazer alterações" : "Limpar formulário"}
        </button>
      </div>
    </form>
  );
}
