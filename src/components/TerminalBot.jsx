import { useState, useRef, useEffect } from 'react'
import { MessageCircle, Bot, X } from 'lucide-react'

const WELCOME_MESSAGE = {
  sender: 'bot',
  text: 'Hola, soy el asistente de BZ Alpha. ¿En qué puedo ayudarte?',
}

const MAIN_MENU_OPTIONS = [
  {
    id: 'stack',
    label: '¿Qué stack tecnológico usaste?',
    response:
      'El motor cuantitativo está en Python (XGBoost + Pandas). El frontend que ves es React con TailwindCSS. Todo se comunica mediante una arquitectura de microservicios.',
  },
  {
    id: 'caidas',
    label: '¿Cómo manejan las caídas del mercado?',
    response:
      "Utilizamos 'Circuit Breakers'. Si la volatilidad excede nuestros umbrales de riesgo, el sistema liquida posiciones y protege el capital en Stablecoins automáticamente.",
  },
  {
    id: 'contacto',
    label: 'Contactar al creador',
    response:
      '¡Por supuesto! Puedes escribirme directamente a [TU_CORREO_AQUÍ] o encontrarme en LinkedIn para agendar una llamada.',
  },
]

const BACK_OPTION = {
  id: 'back',
  label: '🔙 Volver a opciones principales',
}

const TYPING_DELAY_MS = 1000

// Patrón de fondo: velas japonesas y líneas de datos (teal/slate ~4% opacidad)
const CHAT_PATTERN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
  <g fill="none" stroke="rgba(94,234,212,0.04)" stroke-width="0.8">
    <path d="M20 50v-12 M17 38h6v14H17z M20 64v8"/>
    <path d="M45 35v-8 M42 27h6v16H42z M45 51v14"/>
    <path d="M70 55v-18 M67 37h6v20H67z M70 75v6"/>
    <path d="M95 42v-6 M92 36h6v18H92z M95 60v20"/>
  </g>
  <g stroke="rgba(148,163,184,0.03)" stroke-width="0.6" fill="none">
    <path d="M5 85 Q35 78 65 82 T120 80"/>
    <path d="M0 100 Q40 92 80 96 T120 98"/>
    <path d="M10 25 Q50 35 90 28"/>
  </g>
</svg>`

const CHAT_PATTERN_URL = `url("data:image/svg+xml,${encodeURIComponent(CHAT_PATTERN_SVG)}")`

function TerminalBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME_MESSAGE])
  const [currentOptions, setCurrentOptions] = useState(MAIN_MENU_OPTIONS)
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!scrollRef.current) return
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, currentOptions, isTyping])

  const handleOptionClick = (option) => {
    if (option.id === 'back') {
      setCurrentOptions(MAIN_MENU_OPTIONS)
      return
    }

    setMessages((prev) => [...prev, { sender: 'user', text: option.label }])
    setCurrentOptions([])
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) => [...prev, { sender: 'bot', text: option.response }])
      setCurrentOptions([BACK_OPTION])
    }, TYPING_DELAY_MS)
  }

  return (
    <>
      {/* Botón flotante */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-teal-500 text-white shadow-lg shadow-teal-500/30 transition-transform duration-300 hover:scale-110"
          aria-label="Abrir asistente"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={2} />
        </button>
      )}

      {/* Ventana de chat */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 flex h-[500px] max-h-[80vh] w-[350px] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl sm:right-8"
          role="dialog"
          aria-label="BZ Alpha Assistant"
        >
          {/* Cabecera */}
          <div className="flex items-center justify-between bg-teal-600 p-4 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" strokeWidth={2} />
              <span className="font-semibold">BZ Alpha Assistant</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              aria-label="Cerrar chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Área de mensajes */}
          <div
            ref={scrollRef}
            className="flex flex-1 flex-col space-y-4 overflow-y-auto bg-slate-900/95 p-4 bg-blend-[luminosity]"
            style={{
              backgroundImage: CHAT_PATTERN_URL,
              backgroundRepeat: 'repeat',
              backgroundSize: '120px 120px',
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={
                  msg.sender === 'user'
                    ? 'ml-auto max-w-[85%] rounded-2xl rounded-tr-none bg-teal-500 p-3 text-sm text-white shadow-sm'
                    : 'max-w-[85%] rounded-2xl rounded-tl-none bg-slate-800 p-3 text-sm text-slate-200 shadow-sm'
                }
              >
                {msg.text}
              </div>
            ))}

            {isTyping && (
              <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-slate-800 p-3 text-sm text-slate-400 shadow-sm">
                <span className="animate-pulse">...</span>
              </div>
            )}

            {/* Opciones debajo del último mensaje */}
            {currentOptions.length > 0 && !isTyping && (
              <div className="flex flex-wrap gap-2">
                {currentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleOptionClick(opt)}
                    className="rounded-full border border-teal-500/50 bg-transparent px-4 py-2 text-left text-sm text-teal-400 transition-colors hover:bg-teal-500 hover:text-white"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default TerminalBot
