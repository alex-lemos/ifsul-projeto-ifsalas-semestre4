import { useEffect, useState } from "react";

import { DadosContext } from "./DadosContext";
import { useAuth } from "../Auth";

import { getUsers } from "../../services/userService";
import { getDepartamentos } from "../../services/departamentoService";
import { getSalas } from "../../services/salaService";

export function DadosProvider({ children }) {
  const { usuario } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  const [salas, setSalas] = useState([]);
  // Estado para armazenar o resultado do carregamento dos dados
  const [resultadoCarga, setResultadoCarga] = useState({
    usuario: null,
    erro: null,
  });

  // Carrega os dados de usuários, departamentos e salas quando o usuário estiver autenticado
  useEffect(() => {
    // Se não houver usuário autenticado, não faz nada
    if (!usuario) return;

    // Variável para controlar se o componente foi desmontado
    let cancelado = false;

    async function carregarDados() {
      try {
        const [usuariosResponse, departamentosResponse, salasResponse] =
          await Promise.all([
            usuario.is_admin ? getUsers() : Promise.resolve([]),
            getDepartamentos(),
            getSalas(),
          ]);

        // Verifica se o componente foi desmontado antes de atualizar o estado
        if (cancelado) return;

        setUsuarios(usuariosResponse.data ?? usuariosResponse);
        setDepartamentos(departamentosResponse.data ?? departamentosResponse);
        setSalas(salasResponse.data ?? salasResponse);
        setResultadoCarga({ usuario, erro: null });
      } catch (error) {
        if (cancelado) return;

        setUsuarios([]);
        setDepartamentos([]);
        setSalas([]);
        setResultadoCarga({ usuario, erro: error });
      }
    }

    carregarDados();

    return () => {
      cancelado = true;
    };
  }, [usuario]);

  // Verifica se os dados foram carregados com sucesso para o usuário atual
  const dadosCarregados = Boolean(usuario) && resultadoCarga.usuario === usuario;

  // Provedor de contexto com os dados carregados
  const dados = {
    usuarios: dadosCarregados ? usuarios : [],
    setUsuarios,
    departamentos: dadosCarregados ? departamentos : [],
    setDepartamentos,
    salas: dadosCarregados ? salas : [],
    setSalas,
    // Indica se os dados estão sendo carregados ou se houve um erro
    carregando: Boolean(usuario) && !dadosCarregados,
    // Se houver um erro, retorna o erro do resultado da carga, caso contrário, retorna null
    erro: dadosCarregados ? resultadoCarga.erro : null,
  };

  return <DadosContext.Provider value={dados}>{children}</DadosContext.Provider>;
}