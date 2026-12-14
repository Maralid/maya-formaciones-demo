import type { CSSProperties } from 'react'
import { CONFIG } from '../../config/demo.config'
import { estadoNodo, indiceNivel } from '../../domain/carrera'
import { dinero } from '../../domain/format'
import { useDemo } from '../../state/store'
import trofeo from '../../assets/figma/mi-carrera-sin/award.png'
import check from '../../assets/figma/mi-carrera-sin/node-check-white.svg'
import estrella from '../../assets/figma/mi-carrera-sin/node-star-white.svg'

/**
 * Camino a Directora como escalera: cada peldaño es un nivel y sube un poco más que el anterior.
 * Es solo una vista (no se toca). Naranja con check = ya lo lograste, naranja con estrella = estás aquí,
 * gris = falta. El trofeo corona el último peldaño.
 */
export function EscaleraCarrera({ conGanancia = false }: { conGanancia?: boolean }) {
  const { perfil } = useDemo()
  const actual = indiceNivel(perfil)
  const ultimo = CONFIG.niveles.length - 1
  return (
    <ol className="escalera" aria-label="Tu posición en la carrera">
      {CONFIG.niveles.map((nivel, i) => {
        const estado = estadoNodo(i, actual)
        const logrado = estado === 'anterior'
        const aqui = estado === 'actual'
        const esUltimo = i === ultimo
        // Con ganancia: solo tu nivel (lo que ganas hoy) y Directora (lo que ganarías).
        const monto = aqui ? perfil.gananciaActual : esUltimo ? nivel.gananciaReferencial : null
        return (
          <li
            key={nivel.id}
            className={`escalera__peldano escalera__peldano--${estado}`}
            style={{ '--n': i } as CSSProperties}
            aria-current={aqui ? 'step' : undefined}
          >
            {i === ultimo && <img className="escalera__trofeo" src={trofeo} alt="" />}
            <span className="escalera__bloque">
              {logrado && <img src={check} alt="" />}
              {aqui && <img src={estrella} alt="" />}
            </span>
            <small className="escalera__nombre">{nivel.corto}</small>
            {conGanancia && monto != null && (
              <span className={`escalera__nota ${esUltimo && !aqui ? 'escalera__nota--meta' : ''}`}>
                <small>{aqui ? 'Estás aquí' : 'Ganarías'}</small>
                <b>{dinero(monto)}</b>
              </span>
            )}
            {aqui && !conGanancia && <span className="escalera__aqui">Estás aquí</span>}
          </li>
        )
      })}
    </ol>
  )
}
