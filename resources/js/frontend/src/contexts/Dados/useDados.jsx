import { useContext } from "react";
import { DadosContext } from "./DadosContext";

export function useDados() {
  const contexto = useContext(DadosContext);

  if (!contexto) {
    throw new Error("useDados deve ser usado dentro de <DadosProvider>");
  }

  return contexto;
}