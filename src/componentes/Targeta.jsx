export default function Targeta({documento, apellidos, nombres, alumno, anio, curso}){
    return(
        <div 
            className="Tarjeta"
            style={{backgroundColor: alumno ? "aquamarine" : "blueviolet"}}
        >
            <span className="Eliminar" onClick={()=>alert("eliminar")}>x</span>
            <h2>{documento}</h2>
            <h2>{apellidos}, {nombres}</h2>
            <h2>{anio}, {curso}</h2>
        </div>
    )
}