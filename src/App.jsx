import { useState } from "react";
import Listado from "./componentes/Listado";
import Formulario from "./componentes/Formulario"
import "./App.css";

const personasDefault=[
    {id:1, documento:"123456", nombres:"Benjamin", apellidos:"Panicheli", alumno: false, anio:"1", curso:"9"},
    {id:2, documento:"123456", nombres:"Oriana", apellidos:"Panicheli", alumno: false, anio:"2", curso:"4"},
    {id:3, documento:"123456", nombres:"Venja", apellidos:"Mansolla", alumno: true, anio:"3", curso:"9"},
]

export default function App(){
  const [personas, setPersonas] = useState(personasDefault)
  const guardar = (persona) =>{
    console.log(persona);

    let nuevasPersonas = [...personas];
    nuevasPersonas.push(persona);
    setPersonas(nuevasPersonas);
  }

  const eliminar = (persona_id)=>{
    const nuevasPersonas = personas.filter((persona) => persona.id != persona_id)

    console.log(nuevasPersonas)

    setPersonas(nuevasPersonas);
  }

  return (<div className="App">
    <h1>Componente App</h1>
    <div className="Contenedor">
      <Formulario 
        guardar={(persona)=>guardar(persona)}
      />
      <Listado 
        personas={personas}
        eliminar={(persona_id)=>eliminar(persona_id)}
      />
    </div>
  </div>);
}