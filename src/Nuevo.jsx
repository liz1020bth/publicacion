import {useState} from 'react'
function Nuevo()
{
    const [contador,setContador]=useState(0);
    const sumar = () =>
    {
          setContador(contador + 1);
    }
    const restar = () =>
    {
          setContador(contador - 1);
    }



    return(
        <div>
            <h1>Contador de Lizbeth Cochi Mamani</h1>
            <h2>{contador}</h2>
            <button onClick={sumar}>
                Click para aumentar el boton
            </button>
            <br  />
            <button onClick={restar}>
                Click para disminuir el boton
            </button>

        </div>
    );
}
export default Nuevo;
