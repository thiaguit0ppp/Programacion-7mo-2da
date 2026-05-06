export default function Targeta({documento, apellidos, nombres, alumno, anio, curso, eliminar}){
    return(
        <div 
            className="Tarjeta"
            style={{backgroundColor: alumno ? "aquamarine" : "blueviolet"}}
        >
            <span className="Eliminar" onClick={eliminar}>x</span>
            <h2>{documento}</h2>
            <h2>{apellidos}, {nombres}</h2>
            <h2>{anio}, {curso}</h2>
        </div>
    )
}