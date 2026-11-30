import {useState} from "react";

import Modal from "./componentes/Modal.jsx"
import Propio from "./componentes/Propio.jsx"

export default function Inicio(){
    const [contadorGeneral, setContadorGeneral] = useState(0);

    function incrementarContador(){
        setContadorGeneral(contadorGeneral+1);
    }

    return(
        <div>
            <h1>Inicio</h1>
            <h2>Inicio de esta pagina, señores</h2>
            <h4>Cantidad total de clicks: {contadorGeneral}</h4>
            {/* Componentes propios */}
            <Propio titulo="Titulo nuevo" descripcion="Este es un nuevo titulo" nombre="Juan" funcionContadorGeneral={incrementarContador}/>
            <Propio funcionContadorGeneral={incrementarContador}/>
            <Propio funcionContadorGeneral={incrementarContador}/>
            {/* Modales Bootstrap */}           
            <Modal boton="Boton 1" titulo="titulo 4" descripcion="descripcion 4" id="t1" imagen="imagen2.jpg"/>
            <Modal boton="Boton 2" titulo="titulo 2" descripcion="descripcion 2" id="t2" imagen="imagen3.jpg"/>
            <Modal boton="Boton 3" titulo="titulo 3" descripcion="descripcion 3" id="t3" imagen="imagen1.png"/>
        </div>
    )
}
