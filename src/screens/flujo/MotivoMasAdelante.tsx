import { useState } from 'react'
import { HojaInferior } from '../../components/HojaInferior'
import { CONFIG } from '../../config/demo.config'
import { useDemo } from '../../state/store'

interface Props {
  /** X, fondo, Escape o "Omitir": vuelve a Mi campaña sin guardar nada. */
  onCerrar: () => void
  /** "Listo" con un motivo elegido. */
  onListo: () => void
}

/** "Más adelante" en Beneficios: pregunta por qué. Solo informativa, no cambia el flujo. */
export function MotivoMasAdelante({ onCerrar, onListo }: Props) {
  const { sonar } = useDemo()
  const { titulo, apoyo, opciones } = CONFIG.motivosMasAdelante
  const [motivo, setMotivo] = useState<string | null>(null)

  return (
    <HojaInferior
      etiqueta="Por qué más adelante"
      className="hoja--flujo"
      conCerrar
      onCerrar={onCerrar}
      pie={
        <>
          <fry-button hierarchy="secondary" full-width text="Omitir" onfryClick={onCerrar} />
          <fry-button hierarchy="primary" full-width text="Listo" disabled={motivo === null} onfryClick={onListo} />
        </>
      }
    >
      <div className="flujo__cabecera flujo__cabecera--con-x">
        <h2 className="flujo__titulo">{titulo}</h2>
        <p className="flujo__apoyo">{apoyo}</p>
      </div>
      <div className="sueno">
        <div className="sueno__chips" role="radiogroup" aria-label="Motivo">
          {opciones.map((o) => (
            <fry-chip
              key={o}
              type="choice"
              size="small"
              name="motivo"
              label={o}
              value={o}
              checked={motivo === o}
              onfryChange={() => {
                sonar('toque')
                setMotivo(o)
              }}
            />
          ))}
        </div>
      </div>
    </HojaInferior>
  )
}
