import { useEffect, useState } from "react";

export const HookUseEffect = () => {
    //hook useState: permite cambiar le estado de la variable
    const [valor, setValor] = useState<boolean>(false);

    const cambiarValor = (): void => {
        setValor(!valor);
    }

    //hook useEffect: permite ejecutar código en segundo plano (arbitraria)
    //1. Carga o se monta el componente en el DOM (siempre)
    //2. Manejamos una lista de dependencias (opcional)
    useEffect(() => {
        //código a ejecutar
        console.log("Desde el hook useEfect");
    }, [valor]);  //lista de dependencias
    //1.corchetes vacíos se ejecuta una sola vez, cuando se carga el componente en la página


    return (
        <div>
            <h3>Hook UseEffect</h3>
            <button onClick={cambiarValor}>Cambiar</button>
        </div>
    )
}
