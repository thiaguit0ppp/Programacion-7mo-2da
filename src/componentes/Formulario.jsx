import  usePersona  from "../hooks/usePersona"

export default function Formulario({guardar}){
    const [persona, setDatosPersona] = usePersona();

    const hanlderDubmit = (e) =>{
        e.preventDefault();

        const alumno = persona.rol === "alumno";
        const id = (new Date()).getTime()
        guardar({...persona, alumno, id});
    }

    return(
        <div className="Formulario">
            <h1>Componente Formulario</h1>
            <form onSubmit={hanlderDubmit}>
                <input 
                    type="text" 
                    placeholder="Documentos"
                    onChange={ (e) => setDatosPersona("documento", e.target.value)}
                    value={persona.documento}
                    />
                <input 
                    type="text" 
                    placeholder="Apellidos"
                    onChange={ (e) => setDatosPersona("apellidos", e.target.value)}
                    value={persona.apellidos}
                    />
                <input 
                    type="text" 
                    placeholder="Nombres"
                    onChange={ (e) => setDatosPersona("nombres", e.target.value)}
                    value={persona.nombres}
                    />
                <select
                    onChange={ (e) => setDatosPersona("rol", e.target.value)}
                    value={persona.rol}
                >
                    <option value="alumno">Alumno</option>
                    <option value="docente">Docente</option>
                </select>
                <select
                    onChange={ (e) => setDatosPersona("anio", e.target.value)}
                    value={persona.anio}
                >
                    <option value="1">1 año</option>
                    <option value="2">2 año</option>
                    <option value="3">3 año</option>
                    <option value="4">4 año</option>
                    <option value="5">5 año</option>
                    <option value="6">6 año</option>
                </select>
                <select
                    onChange={ (e) => setDatosPersona("curso", e.target.value)}
                    value={persona.curso}
                >
                    <option value="1">1 division</option>
                    <option value="2">2 division</option>
                    <option value="3">3 division</option>
                    <option value="4">4 division</option>
                    <option value="5">5 division</option>
                    <option value="6">6 division</option>
                    <option value="7">7 division</option>
                    <option value="8">8 division</option>
                    <option value="9">9 division</option>
                </select>
                <button type="submit">Guardar</button>
            </form>
        </div>
    )
}