import '../styles/ChatXD.css'
import { useState, useRef, useEffect } from "react";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { Bot, SendHorizontal, User as UserIcon, LoaderCircle } from 'lucide-react';

function Chat() {
    
    const [mensajeInput, setMensajeInput] = useState("");
  
    const [historial, setHistorial] = useState([]);

    const [cargando, setCargando] = useState(false);
    const chatEndRef = useRef(null);


    const API_KEY = "TU API KEY DE GOOGLE STUDIO , choro te crees ";
    const genAI = new GoogleGenerativeAI(API_KEY);
   
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

   
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [historial]);

    const manejarEnvio = async (e) => {

        if (e) e.preventDefault();
        
        // No enviar si el input está vacío o solo tiene espacios, o si ya está cargando
        if (!mensajeInput.trim() || cargando) return;

        const mensajeUsuario = mensajeInput.trim();
        
        // 1. Agregar mensaje del usuario al historial visual inmediatamente
        const nuevoHistorial = [...historial, { emisor: 'user', texto: mensajeUsuario }];
        setHistorial(nuevoHistorial);
        // Limpiar el input
        setMensajeInput("");
        // Mostrar estado de carga
        setCargando(true);

        try {
           
            const result = await model.generateContent(mensajeUsuario);
            const response = await result.response;
            const textoRespuesta = response.text();

            // 3. Agregar respuesta de la IA al historial
            setHistorial(prev => [...prev, { emisor: 'ai', texto: textoRespuesta }]);
        } catch (error) {
            console.error("Error llamando a Gémini:", error);
            setHistorial(prev => [...prev, { emisor: 'ai', texto: "❌ Lo siento, hubo un error en la conexión con la IA." }]);
        } finally {
            // Quitar estado de carga independientemente de si hubo error o no
            setCargando(false);
        }
    };


    const manejarKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            manejarEnvio();
        }
    };

    return (
        <div className="chat-master-container">
            <header className="chat-header">
                <Bot className="header-icon" />
                <div>
                    <h1>Asistente IA</h1>
                    <p>Consultoría Automatizada</p>
                </div>
            </header>

            {/* Zona de visualización de mensajes */}
            <div className="chat-messages-container">
                {historial.length === 0 && (
                    <div className="welcome-message">
                        <Bot size={48} className="welcome-icon" />
                        <h3>¿En qué puedo ayudarte hoy?</h3>
                        <p>Escribe tu consulta abajo para comenzar.</p>
                    </div>
                )}
                
                {historial.map((msg, index) => (
                    <div key={index} className={`message-row ${msg.emisor === 'user' ? 'user-row' : 'ai-row'}`}>
                        <div className="avatar">
                            {msg.emisor === 'user' ? <UserIcon size={20} /> : <Bot size={20} />}
                        </div>
                        <div className="message-bubble">
                            {msg.texto}
                        </div>
                    </div>
                ))}

                {/* Indicador de carga */}
                {cargando && (
                    <div className="message-row ai-row">
                        <div className="avatar">
                            <Bot size={20} />
                        </div>
                        <div className="message-bubble loading-bubble">
                            <LoaderCircle className="spinner" />
                            <span>Gémini está pensando...</span>
                        </div>
                    </div>
                )}
                
                {/* Referencia invisible para el scroll automático */}
                <div ref={chatEndRef} />
            </div>

            {/* Zona del input estilisado */}
            <form className="chat-input-area" onSubmit={manejarEnvio}>
                <textarea
                    placeholder="Escribe tu consulta aquí..."
                    value={mensajeInput}
                    onChange={(e) => setMensajeInput(e.target.value)}
                    onKeyDown={manejarKeyDown}
                    rows="1"
                />
                <button 
                    type="submit" 
                    className="btn-send" 
                    disabled={!mensajeInput.trim() || cargando}
                    title="Enviar mensaje"
                >
                    <SendHorizontal />
                </button>
            </form>
        </div>
    );
};

export default Chat;