
export const Funciones = () => {

    //Funciones return
    const sumar = (): number => {
        //llamar método
        mensaje();
        return 7 + 1;
    }

    //Funciones con parámetros return - void
    const multiplicar = (num1: number, num2: number): number => {
        return num1 * num2;
    }

    //Funciones void
    const mensaje = (): void => {
        console.log("Segundo Sistemas");
    }

    return (
        <div>
            <h3>Funciones</h3>
            <span>El resultado de la suma es : {sumar()}</span>
            <br />
            <span>El resultado de la multiplicación es : {multiplicar(8, 3)}</span>
        </div>
    )
}
