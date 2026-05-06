import { Route ,Routes} from "react-router-dom";
import Login from '../pages/Login';

function Rutas() {
   
    return(
        <Routes>

            <Route path='/' element={<Login/>}/>

        </Routes>
    )
}

export default Rutas;