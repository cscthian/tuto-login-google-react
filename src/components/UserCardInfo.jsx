import { useEffect, useState } from "react"
import { app } from "../firebase";
import { 
    getAuth,
    signOut
} from "firebase/auth";

export default function UserCardInfo() {
    const [usuario, setUsuario] = useState(null)

    // methods
    const getUserSession = async () => {
        const auth = getAuth(app);
        await auth.authStateReady();
        return auth.currentUser
    }

    const logoutUser = async () => {
        const auth = getAuth(app);
        await signOut(auth)
        location.reload()
    }

    useEffect(() => {
        const loadUser = async () => {
            const u = await getUserSession()
            const idToken = await u.getIdToken()
            console.log(idToken);
            
            setUsuario(u)
        }
        loadUser()
    }, [])

    return (
        <div className="bg-green-400 flex justify-center items-center
        p-4 my-4">
            { usuario ?
            <div className="flex flex-col items-center justify-center">
                <p className="text-2xl mb-4">usuario: {usuario.email}</p>
                <button onClick={logoutUser}>Cerrar sesion</button>
            </div>
                
            : 
                <p>No hay sesion</p>
            }
        </div>
    )
}