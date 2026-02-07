//rafc + enter
//Componente en React
export const TiposBasicos = () => {
    //Implementar código typescript
    //Tipos de datos - Variables
    /* let nombre: string | number = "Viviana";
    nombre = 34; */
    //let nombre: string = "Viviana";

    //Tipos de datos - Constantes
    const nombre: string = "Viviana";
    const edad: number = 34;
    const donanteOrganos: boolean = true;

    //Arreglos
    const poderes: string[] = ["velocidad", "volar", "invisibilidad"];
    //Añadir elementos en el arreglo
    poderes.push("fuerza");

    return (
        <div>
            <h3>Tipos Básicos</h3>
            {nombre}, {edad}, {donanteOrganos ? "donante" : "no donante"}
            <br/>
            {poderes.join(", ")}
        </div>
    )
}
