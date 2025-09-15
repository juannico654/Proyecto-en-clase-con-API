import { Link } from "react-router-dom"
import { FaFutbol } from "react-icons/fa";
import { GiSoccerKick } from "react-icons/gi";
import { VscJersey } from "react-icons/vsc";
import { GiSoccerField } from "react-icons/gi";
import './styles/nav.css'
const Nav=()=>(
    <div className="aling">
        <Link><p className="text"><FaFutbol />Inicio</p></Link>
        <Link><p className="text"><GiSoccerKick />Jugadores</p></Link>
        <Link><p className="text"><VscJersey />Equipos</p></Link>
        <Link><p className="text"><GiSoccerField />Partidos</p></Link>
        <Link><p className="text">Ligas</p></Link>
        <Link><p className="text">Copas</p></Link>
        <Link><p className="text">Seleciones</p></Link>
    </div>
)
export default Nav