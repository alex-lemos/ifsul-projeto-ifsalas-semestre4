export default function SelecaoMultipla({
  className = "",
  ariaLabel,
  resumo,
  valoresSelecionados,
  opcoes,
  onChange,
  mensagemVazia,
}) {
  return (
    <details className={`form-multiselect ${className}`.trim()}>
      <summary aria-label={ariaLabel}>{resumo}</summary>
      <div className="form-multiselect-options">
        {opcoes.length === 0 ? (
          <span>{mensagemVazia}</span>
        ) : (
          opcoes.map(({ valor, rotulo }) => (
            <label key={valor}>
              <input
                type="checkbox"
                value={valor}
                checked={valoresSelecionados.includes(valor)}
                onChange={(event) =>
                  onChange(
                    event.target.checked
                      ? [...valoresSelecionados, valor]
                      : valoresSelecionados.filter((selecionado) =>
                          selecionado !== valor,
                        ),
                  )
                }
              />
              {rotulo}
            </label>
          ))
        )}
      </div>
    </details>
  );
}
