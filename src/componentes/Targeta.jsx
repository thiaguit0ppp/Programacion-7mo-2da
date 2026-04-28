export default function Targeta({documento, apellidos, nombres, alumno}){
    return(
        <div 
            className="Tarjeta"
            style={{backgroundColor: alumno ? "aquamarine" : "blueviolet"}}
        >
            <h2>{documento}</h2>
            <h2>{apellidos}, {nombres}</h2>
        </div>
    )
}