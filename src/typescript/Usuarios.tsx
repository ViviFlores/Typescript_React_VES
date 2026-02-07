import { useEffect, useState } from "react"
import { reqResApi } from "../api/reqRes";
import type { ListaUsuarios, Usuario } from "../interfaces/interfacesReqRes";

export const Usuarios = () => {
    //hook useState: permite manejar el estado del arreglo de los datos de la API
    const [users, setUsers] = useState<Usuario[]>([]);

    //hook useEffect: permitir establecer conexión con el API
    useEffect(() => {
        //llamar a la API
        reqResApi.get<ListaUsuarios>("/users")
            .then(resp => {
                //console.log(resp.data.data);
                //Modificar el valor del arreglo users por el arreglo data
                setUsers(resp.data.data);
            })
            .catch(console.log)
    }, []);

    //Función que va a retornar una sección del código del componente
    const itemUsuario = ({ first_name, last_name, email, avatar }: Usuario) => {
        return (
            <tr>
                <td>
                    <img src={avatar}
                        alt={first_name}
                        style={{
                            width: 40,
                            borderRadius: 8
                        }} />
                </td>
                <td>{first_name} {last_name}</td>
                <td>{email}</td>
            </tr>
        )
    }

    return (
        <div>
            <h3>Lista de Usuarios</h3>
            <table className="table">
                <thead>
                    <tr>
                        <th>Avatar</th>
                        <th>Nombre</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((usuario: Usuario) => itemUsuario(usuario))
                    }
                </tbody>
            </table>
        </div>
    )
}
