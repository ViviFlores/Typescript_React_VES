import { useState } from "react"

//rafc + enter
//Componente funcional en React
export const ContadorHookUseSate = () => {
    //hook useState: permite cambiar el estado (valor) de variables, arreglos, objetos, componentes funcionales
    const [contador, setContador] = useState<number>(0);

    //Función para cambiar el estado del contador
    const cambiarContador = (numero: number): void => { //1
        //Función del hook useState para modificar el valor del contador
        setContador(contador + numero);
        //setContador(3 - 1))
    }

    /* const cambiarContador2 = (numero: number): void => {
        setContador(contador - numero);
    } */

    return (
        <div>
            <h3>Contador: <small>{contador}</small></h3>
            <button className="btn btn-primary"
                onClick={() => cambiarContador(1)}>
                +1
            </button>
            &nbsp;
            <button className="btn btn-primary"
                onClick={() => cambiarContador(-1)}
                disabled={contador == 0}>
                -1
            </button>
        </div>
    )
}
