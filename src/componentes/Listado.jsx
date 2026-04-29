import Targeta from "./Targeta"

export default function Listado({personas}){
    return(<div style={{flex:3}}>
        <h1>Componente listado</h1>
        <div className="Listado">
            {personas.map((personas, index) =>
            <Targeta 
                documento={personas.documento}
                nombres={personas.nombres}
                apellidos={personas.apellidos}
                alumno={personas.alumno}
                anio={personas.anio}
                curso={personas.curso}
            />
            )}
        </div>
    </div>)
}