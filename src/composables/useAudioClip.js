import { ref, onBeforeUnmount } from 'vue'
import { Howl } from 'howler'

export function useAudioClip() {
  let sonido = null
  const estado = ref('parado')

  function detener() {
    if (sonido) {
      sonido.stop()
      sonido.unload()
      sonido = null
    }
    if (estado.value !== 'error') estado.value = 'parado'
  }

  function reproducirFragmento(src, { duracion = 5, alEmpezar, alFallar } = {}) {
    detener()
    estado.value = 'cargando'
    let empezado = false

    const howl = new Howl({
      src: [src],
      html5: true,
      onload() {
        if (howl !== sonido) return
        const total = howl.duration()
        const inicio = Math.random() * Math.max(0, total - duracion)
        howl.seek(inicio)
        howl.play()
      },
      onplay() {
        if (howl !== sonido || empezado) return
        empezado = true
        estado.value = 'sonando'
        alEmpezar?.()
      },
      onloaderror() {
        if (howl !== sonido) return
        estado.value = 'error'
        alFallar?.()
      },
      onplayerror() {
        if (howl !== sonido) return
        estado.value = 'error'
        alFallar?.()
      },
    })
    sonido = howl
  }

  onBeforeUnmount(detener)

  return { estado, reproducirFragmento, detener }
}
