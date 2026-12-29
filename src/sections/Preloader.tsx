/**
 * Entrada de la portada: fondo negro con la marca, que se desvanece. Va hecha con CSS (src/index.css) para que
 * termine aunque el JavaScript tarde en llegar.
 */
export default function Preloader() {
  return (
    <div className="entrada" aria-hidden="true">
      <span className="entrada-marca">DIETTISSIMA</span>
    </div>
  )
}
