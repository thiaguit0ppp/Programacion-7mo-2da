import Listado from "./componentes/Listado";
import Formulario from "./componentes/Formulario"
import "./App.css";

const personas=[
    {documento:"123456", nombres:"Benjamin", apellidos:"Panicheli", alumno: false},
    {documento:"123456", nombres:"Oriana", apellidos:"Panicheli", alumno: false},
    {documento:"123456", nombres:"Venja", apellidos:"Mansolla", alumno: true},
]

export default function App(){

  return (<div className="App">
    <h1>Componente App</h1>
    <div className="Contenedor">
      <Formulario />
      <Listado 
        personas={personas}
      />
    </div>
  </div>);
}