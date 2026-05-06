import Targeta from "./Targeta"

export default function Listado({personas, eliminar}){
    return(<div style={{flex:3}}>
        <h1>Componente listado</h1>
        <div className="Listado">
            {personas.map((personas, index) =>
            <Targeta 
                key={personas.id}
                documento={personas.documento}
                nombres={personas.nombres}
                apellidos={personas.apellidos}
                alumno={personas.alumno}
                anio={personas.anio}
                curso={personas.curso}
                eliminar={()=>eliminar(personas.id)}
            />
            )}
        </div>
    </div>)
}