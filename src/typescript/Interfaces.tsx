//rafc + enter

//Definir interface para estructuras el objeto
interface Persona {
    nombreCompleto: string;
    edad: number;
    direccion: Direccion;
}

interface Direccion {
    pais: string;
    ciudad: string;
    casaNumero: number;
}

export const Interfaces = () => {
    //Crear objeto
    const persona: Persona = {
        nombreCompleto: "Viviana Flores",
        edad: 34,
        direccion: {
            pais: "Ecuador",
            ciudad: "Quito",
            casaNumero: 365
        }
    }
    //Acceder a las propiedades del objeto
    //persona.nombreCompleto = "Viviana Flores";
    //No se pueden instanciar las interfaces
    //const personaInstancia = new Persona();

    return (
        <div>
            <h3>Interfaces</h3>
            {JSON.stringify(persona)}
        </div>
    )
}
