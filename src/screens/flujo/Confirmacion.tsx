import { HojaInferior } from '../../components/HojaInferior'
import { NotaLegal } from '../../components/NotaLegal'
import { CONFIG } from '../../config/demo.config'
import { dinero } from '../../domain/format'
import { useDemo } from '../../state/store'
import trofeo from '../../assets/figma/mi-carrera-sin/award.png'

interface Props {
  onSalir: () => void
  /** Abre la proyección precargada: el "cómo" del plan. */
  onSimular: () => void
}

/**
 * Modal 3 · Confirmación. Devuelve las palabras de la Emprendedora (sueño, meta, campaña),
 * tiende el puente desde SU ganancia actual y convierte el "cómo" en acción: proyectar su plan.
 * Tocar "Proyectar mi plan" es la señal de intención que captura esta vista.
 */
export function Confirmacion({ onSalir, onSimular }: Props) {
  const { sesion, perfil, mio } = useDemo()
  const sueno = mio.sueno
  if (!sueno) return null

  return (
    <HojaInferior
      etiqueta="Tu sueño ya tiene un camino"
      className="hoja--flujo hoja--pregunta-fija"
      onCerrar={onSalir}
      pie={
        <>
          <fry-button hierarchy="secondary" full-width text="Más adelante" onfryClick={onSalir} />
          <fry-button hierarchy="primary" full-width text="Proyectar mi plan" onfryClick={onSimular} />
        </>
      }
    >
      <section className="sueno-card sueno-card--hoja">
        <img className="sueno-card__trofeo" src={trofeo} alt="" />
        <div className="sueno-card__texto">
          <span className="sueno-card__etiqueta">Tu sueño</span>
          <b>{sueno.texto}</b>
        </div>
      </section>

      <div className="flujo__cabecera flujo__cabecera--tras-sueno">
        <h2 className="flujo__titulo">
          {sesion?.nombre ? `${sesion.nombre}, tu` : '¡Tu'} sueño ya tiene un camino{sesion?.nombre ? '' : '!'}
        </h2>
        <div className="comparativo" role="group" aria-label="Tu ganancia por campaña">
          <div className="comparativo__col">
            <span className="comparativo__rotulo">Hoy ganas</span>
            <b className="comparativo__monto">{dinero(perfil.gananciaActual ?? 0)}</b>
          </div>
          <fry-icon name="arrow-right-outline" class="comparativo__flecha" />
          <div className="comparativo__col comparativo__col--meta">
            <span className="comparativo__rotulo">Como Directora, desde</span>
            <b className="comparativo__monto">{dinero(CONFIG.gananciaDirectora)}*</b>
          </div>
        </div>
        <p className="comparativo__unidad">por campaña</p>
        <NotaLegal tipo="ganancia" className="confirmacion__legal" />
      </div>

      <section className="confirmacion__como">
        <h3>¿Y cómo se llega?</h3>
        <ul className="pasos-lista">
          <li>
            <span className="pasos-lista__icono"><fry-icon name="calendar-outline" /></span>
            Ve qué necesitas campaña a campaña
          </li>
          <li>
            <span className="pasos-lista__icono"><fry-icon name="edit-01-outline" /></span>
            Ajústalo cuando quieras
          </li>
          <li>
            <span className="pasos-lista__icono"><fry-icon name="check-circle-filled" /></span>
            Proyectar no te compromete a nada
          </li>
        </ul>
      </section>
    </HojaInferior>
  )
}
