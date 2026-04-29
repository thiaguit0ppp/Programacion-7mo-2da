import { useState } from "react";
import Listado from "./componentes/Listado";
import Formulario from "./componentes/Formulario"
import "./App.css";

const personasDefault=[
    {documento:"123456", nombres:"Benjamin", apellidos:"Panicheli", alumno: false, anio:"1", curso:"9"},
    {documento:"123456", nombres:"Oriana", apellidos:"Panicheli", alumno: false, anio:"2", curso:"4"},
    {documento:"123456", nombres:"Venja", apellidos:"Mansolla", alumno: true, anio:"3", curso:"9"},
]

export default function App(){
  const [personas, setPersonas] = useState(personasDefault)
  const guardar = (persona) =>{
    console.log(persona);

    let nuevasPersonas = [...personas];
    nuevasPersonas.push(persona);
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
      />
    </div>
  </div>);
}