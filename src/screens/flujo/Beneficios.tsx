import { useState } from 'react'
import { HojaInferior } from '../../components/HojaInferior'
import { NotaLegal } from '../../components/NotaLegal'
import { CONFIG } from '../../config/demo.config'
import { conMontos, dinero } from '../../domain/format'
import { useDemo } from '../../state/store'
import { EscaleraCarrera } from '../carrera/EscaleraCarrera'
import foto from '../../assets/figma/modal-1/photo-directora.jpg'
import bolsa from '../../assets/figma/modal-1/moneybag.png'
import avion from '../../assets/figma/modal-1/airplane.png'
import moneda from '../../assets/figma/home/ind-ganancia.png'
import monedero from '../../assets/figma/mi-negocio/coinpurse.png'

// Imagen y encuadre de cada ícono; los textos viven en CONFIG.beneficiosDirectora.
const ICONOS = {
  monedero: { imagen: monedero, clase: '' },
  bolsa: { imagen: bolsa, clase: 'paso__icono--bolsa' },
  moneda: { imagen: moneda, clase: '' },
  avion: { imagen: avion, clase: 'paso__icono--avion' },
} as const

interface Props {
  onMasAdelante: () => void
  onQuiero: () => void
}

/** Modal 1 · Beneficios + pregunta de interés. */
export function Beneficios({ onMasAdelante, onQuiero }: Props) {
  const { perfil, avisar } = useDemo()
  // Las que aún no ganan por grupo (Consultora y CEM) ven la versión en condicional.
  const conGrupo = perfil.nivel === 'cemSenior'
  const nivel = CONFIG.niveles.find((n) => n.id === perfil.nivel)
  const activas = String(CONFIG.activasDirectora)
  // El video arranca solo al abrir el modal y se desmonta (se detiene) al cerrar o avanzar.
  // Sin conexión queda la foto con el botón de reproducir.
  const detalleDe = (b: (typeof CONFIG.beneficiosDirectora)[number]) =>
    (conGrupo || !b.detalleSinGrupo ? b.detalle : b.detalleSinGrupo).replace('{activas}', activas)
  const conMonto = CONFIG.beneficiosDirectora.filter((b) => b.monto !== undefined)
  const sinMonto = CONFIG.beneficiosDirectora.filter((b) => b.monto === undefined)
  const [reproduciendo, setReproduciendo] = useState(() => navigator.onLine)

  const reproducir = () => {
    if (!navigator.onLine) {
      avisar('No hay conexión para reproducir el video.')
      return
    }
    setReproduciendo(true)
  }

  return (
    <HojaInferior
      etiqueta="Beneficios de ser Directora"
      className="hoja--flujo hoja--pregunta-fija"
      onCerrar={onMasAdelante}
      pie={
        <>
          <div className="flujo__pregunta-fija">
            <h3>¿Te gustaría ser Directora?</h3>
            <p className="flujo__apoyo">Decirlo no te compromete a nada. Puedes ir a tu ritmo.</p>
          </div>
          <fry-button hierarchy="secondary" full-width text="Más adelante" onfryClick={onMasAdelante} />
          <fry-button hierarchy="primary" full-width text="Sí, quiero" onfryClick={onQuiero} />
        </>
      }
    >
      <div className="video">
        <img className="video__portada" src={foto} alt="Directora Yanbal saludando" />
        {reproduciendo ? (
          <iframe
            className="video__reproductor"
            src={`https://www.youtube-nocookie.com/embed/${CONFIG.video.youtubeId}?autoplay=1&playsinline=1&rel=0`}
            title="Video: así gana una Directora"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="video__play" onClick={reproducir} aria-label="Reproducir video">
            <fry-icon name="play-filled" />
          </button>
        )}
      </div>

      {/* El título queda pegado arriba al desplazar; el video y el detalle se van. */}
      <h2 className="flujo__titulo flujo__titulo--fijo">
        Así una Directora gana desde <span className="acento">{dinero(CONFIG.gananciaDirectora)} por campaña*</span>
      </h2>
      <div className="flujo__cabecera flujo__cabecera--sin-titulo">
        <p className="flujo__apoyo">
          Hoy ganas {dinero(perfil.gananciaActual ?? 0)}{nivel ? ` como ${nivel.nombre}` : ''}. Como Directora, así
          se compondría tu ganancia:
        </p>
      </div>

      {/* Recibo: los tres montos se suman en la ganancia de Directora. El viaje va aparte, sin monto. */}
      <div className="beneficios">
        <ul className="recibo">
          {conMonto.map((b) => (
            <li className="recibo__fila" key={b.titulo}>
              <span className={`paso__icono recibo__icono ${ICONOS[b.icono].clase}`}>
                <img src={ICONOS[b.icono].imagen} alt="" />
              </span>
              <b className="recibo__titulo">{b.titulo}</b>
              <span className="recibo__monto">{dinero(b.monto ?? 0)}</span>
              <span className="recibo__detalle">{detalleDe(b)}</span>
            </li>
          ))}
        </ul>
        {sinMonto.map((b) => (
          <div className="ademas-card" key={b.titulo}>
            <span className={`paso__icono ademas-card__icono ${ICONOS[b.icono].clase}`}>
              <img src={ICONOS[b.icono].imagen} alt="" />
            </span>
            <span className="ademas-card__texto">
              <span className="ademas-card__etiqueta">Además</span>
              <b>{b.titulo}</b>
              <span className="paso__detalle">{detalleDe(b)}</span>
            </span>
          </div>
        ))}
      </div>

      {perfil.avance && (
        <div className="avance">
          <b>Tu avance hacia Directora</b>
          <EscaleraCarrera />
          <p>{conMontos(perfil.avance.texto)}</p>
        </div>
      )}

      <div className="flujo__pregunta">
        <NotaLegal tipo="ganancia" className="flujo__legal" />
      </div>
    </HojaInferior>
  )
}
