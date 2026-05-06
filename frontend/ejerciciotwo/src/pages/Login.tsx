import { useState } from 'react';
import '../styles/Login.css'
import {User} from 'lucide-react';
import ChatBot from '../components/Chat';

function Login()  {
    const [componente, setComponente] = useState('Login')
    const [user,setUser] = useState("");
    const [password , setPassword] = useState("")

    const loguearse = async (e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:3000/login", {
            method:"POST",
            headers: {
                'Content-Type':"Application/json",
            },
            body: JSON.stringify({
                username:user,
                password: password
            })
        });
        console.log(res);

        if(res.ok) {
            console.log('todo bien');
            setComponente('ChatBot');
        };
        
    }


    return(
        <>
            {componente === 'Login' && (
                <section className='loginContainer'>

                <div className='left_container'>
                    <h1 className='titulo_login'> Bienvenido</h1>
                <p className='p_login'>El sistema web de consultoria automatizada por IA le da la bienvenida.</p>
                </div>
                <form className='right_container' onSubmit={loguearse}>
                    <User className='iconUserLogin' />
                    <div className='inputContainer'>
                        <input type="text" placeholder='Ingrese su usuario' id='inpUsername'
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                        />
                        <input type="text" placeholder='Ingrese su contraseña' id='inpPassword'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                    <button className='btnLogin' type='submit' 
                        
                        >
                        LOGUEARSE
                    </button>
                </form>
            </section>
            )}

            {componente === 'ChatBot' && <ChatBot/>}
        </>
    )
}

export default Login;

