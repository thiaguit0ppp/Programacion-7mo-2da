import {useState} from "react";

export default function Formulario({guardar}){
    const [documento, setDocumento] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [nombres, setNombres] = useState("");
    const [rol, setRol] = useState("");
    const [anio, setAnio] = useState("");
    const [curso, setCurso] = useState("");

    const hanlderDubmit = (e) =>{
        e.preventDefault();
        console.log({documento, apellidos, nombres, rol, anio, curso})

        const alumno = rol === "alumno";
        const persona={
            documento,
            apellidos,
            nombres,
            alumno,
            anio,
            curso
        }
        guardar(persona);
    }

    return(
        <div className="Formulario">
            <h1>Componente Formulario</h1>
            <form onSubmit={hanlderDubmit}>
                <input 
                    type="text" 
                    placeholder="Documentos"
                    onChange={ (e) => setDocumento(e.target.value)}
                    value={documento}
                    />
                <input 
                    type="text" 
                    placeholder="Apellidos"
                    onChange={ (e) => setApellidos(e.target.value)}
                    value={apellidos}
                    />
                <input 
                    type="text" 
                    placeholder="Nombres"
                    onChange={ (e) => setNombres(e.target.value)}
                    value={nombres}
                    />
                <select
                    onChange={ (e) => setRol(e.target.value)}
                    value={rol}
                >
                    <option value="alumno">Alumno</option>
                    <option value="docente">Docente</option>
                </select>
                <select
                    onChange={ (e) => setAnio(e.target.value)}
                    value={anio}
                >
                    <option value="1">1 año</option>
                    <option value="2">2 año</option>
                    <option value="3">3 año</option>
                    <option value="4">4 año</option>
                    <option value="5">5 año</option>
                    <option value="6">6 año</option>
                </select>
                <select
                    onChange={ (e) => setCurso(e.target.value)}
                    value={curso}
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