import { Link } from "react-router-dom";

export default function Navegador() {
    return (
        <nav>
            <Link to="/">Inicio</Link>
            <Link to="/contacto">Contacto</Link>
            <Link to="/ruta">Ruta</Link>
        </nav>
    )
}