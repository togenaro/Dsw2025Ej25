import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


  // Definición del estado 'show' para controlar la visibilidad de los productos
  const [show, setShow] = useState(false)

  // Función para alternar el estado 'show'
  const toggleShow = function() {
    setShow(!show);
  };
  
  const productos = [
    { id: 1, nombre: 'Laptop', precio: 1200 },
    { id: 2, nombre: 'Mouse', precio: 25 },
    { id: 3, nombre: 'Teclado', precio: 45 },
  ];

  return (

      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>

        <h1>Listado de productos</h1>

        <button onClick={toggleShow}>
          {show ? "Ocultar productos" : "Mostrar productos"} 

          {/* Alternativa con if-else (no recomendada en JSX)
          if (show) {
            "Ocultar productos"
          } else {
            "Mostrar productos"
          }
          */}
        </button>

        {/* Formas de renderizar condicionalmente:

          1. if-else (no recomendado en JSX)
          2. Operador ternario
          3. Operador lógico AND (&&)

          1. if-else (no recomendado en JSX)
          if (show) {
            <ul>
              {productos.map((p) => (
                <li key={p.id}>
                  {p.nombre} - ${p.precio}
                </li>
              ))}
            </ul>
          } else {
            null
          }
          
          2. Operador ternario
          {show ? (
            <ul>
              {productos.map((p) => (
                <li key={p.id}>
                  {p.nombre} - ${p.precio}
                </li>
              ))}
            </ul>
          ) : null}

          3. Operador lógico AND (&&)
          {show && (
            <ul>
              {productos.map((p) => (
                <li key={p.id}>
                  {p.nombre} - ${p.precio}
                </li>
              ))}
            </ul>
          )}
        
        */}

        {/*Renderización: Es el proceso de mostrar elementos en pantalla.*/}
        {/* Renderizado condicional, usando Operador lógico AND (&&)*/}
        
        { show &&
          <ul>
            {productos.map((p) => (
              <li key={p.id}>
                {p.nombre} - ${p.precio}
              </li>
            ))}
          </ul>
        }

      </div>
      
  );

}

export default App
