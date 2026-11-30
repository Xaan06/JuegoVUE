import { ref, onBeforeUnmount } from 'vue'
import { Howl } from 'howler'

// composable = funcion q usa cosas de vue y se puede usar en cualquier componente
// este se encarga de todo lo del audio con howler, asi gameplay no tiene q saber como va howler
export function useAudioClip() {
  let sonido = null // el howl q esta sonando ahora (let normal porque la pantalla no lo necesita)
  const estado = ref('parado') // 'parado' | 'cargando' | 'sonando' | 'error'. es ref porque audioclip.vue lo enseña

  // para la cancion y la borra de memoria
  // unload libera la memoria, si no cada pregunta dejaria un audio olvidado
  function detener() {
    if (sonido) {
      sonido.stop()
      sonido.unload()
      sonido = null
    }
    if (estado.value !== 'error') estado.value = 'parado'
  }

  // pone un trozo de 5 segundos de la cancion empezando en un sitio al azar
  // alEmpezar y alFallar son funciones q le pasa gameplay para q las llame cuando pase eso (callbacks)
  function reproducirFragmento(src, { duracion = 5, alEmpezar, alFallar } = {}) {
    detener() // por si habia otra sonando
    estado.value = 'cargando'
    let empezado = false // para avisar solo la primera vez q empieza a sonar

    const howl = new Howl({
      src: [src],
      html5: true, // modo streaming, empieza a sonar sin bajar el mp3 entero

      // 1. cuando ya ha cargado el archivo
      // hasta q no carga no se sabe cuanto dura, por eso el punto al azar se calcula aqui
      onload() {
        if (howl !== sonido) return // si este audio ya no es el actual (me he ido) no hace nada
        const total = howl.duration()
        // al azar entre 0 y (duracion - 5) para q quepan los 5 segundos
        const inicio = Math.random() * Math.max(0, total - duracion)
        howl.seek(inicio) // salta a ese segundo
        howl.play()
      },

      // 2. cuando empieza a sonar de verdad -> avisa a gameplay para q empiece la cuenta atras
      onplay() {
        if (howl !== sonido || empezado) return // con html5 esto puede saltar 2 veces, asi solo cuenta la primera
        empezado = true
        estado.value = 'sonando'
        alEmpezar?.() // el ?. es para q solo la llame si existe
      },

      // si el mp3 no existe o no se puede leer
      onloaderror() {
        if (howl !== sonido) return
        estado.value = 'error'
        alFallar?.()
      },

      // si el navegador no deja reproducirlo
      onplayerror() {
        if (howl !== sonido) return
        estado.value = 'error'
        alFallar?.()
      },
    })
    sonido = howl // ahora este es el audio actual
  }

  // si el componente q usa esto desaparece (me voy a otra pagina) se para la musica
  onBeforeUnmount(detener)

  return { estado, reproducirFragmento, detener }
}
