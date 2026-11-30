import { useState } from "react";

import "../estilos/Propio.css"


export default function Propio({ titulo = "Hola", nombre = "Alex", descripcion = "jlaksjfkasjlkfjaslkfjkljsdkjlf", funcionContadorGeneral}) {

    const [estado, setEstado] = useState(false);

    const [clicks, setClicks] = useState(0);

    function cambiarEstado(){
        setEstado(!estado)
    }

    function incrementarClicks(){
        setClicks(clicks+1)
        funcionContadorGeneral()
    }

    return (
        <div className="tarjeta-propia">
            <h1>{titulo}</h1>
            <h4>{nombre}</h4>
            <p>{descripcion}</p>
            <p>Número de clicks por tarjeta: {clicks}</p>
            <button onClick={funcionContadorGeneral}>
                Incrementar contador general
            </button>
            <button onClick={incrementarClicks}>
                Dar click
            </button>
            <button onClick={cambiarEstado}>
                {estado?"No me gusta":"Me gusta"}
            </button>
        </div>
    )
}