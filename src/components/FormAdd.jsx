import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { crearRegistro } from '../actions/nominal'

const FormAdd = () => {

    const dispatch = useDispatch()

    const [viewFrom, setViewFrom] = useState(false)

    const [cantidadPago, setCantidadPago] = useState({
        horas: 0,
        precioHora: 0
    })

    const { precioHora, horas } = cantidadPago;
    const handleAdd = () => {
        setViewFrom(!viewFrom)
    }

    const handleChange = (e) => {
        setCantidadPago({
            ...cantidadPago,
            [e.target.name]: e.target.value
        })
    }

    const handleSave = (e) => {
        const cantidadFinal = horas * precioHora;
        dispatch(crearRegistro(cantidadFinal));
        setCantidadPago({
            horas: 0,
            precioHora: 0
        });
    }

    return (
        <div>
            <button className='btn green' onClick={handleAdd}>
                {
                    !viewFrom ? "Agregar" : "Cerrar"
                }

            </button>
            {
                viewFrom && (<>
                    <div>
                        <label htmlFor="icon_prefix1">Pago por Hora:</label>
                        <input type='text' placeholder='Ingresa Cantidad Pago por Hora' name='precioHora' value={precioHora} onChange={handleChange} />
                    </div>
                     <div>
                        <label htmlFor="icon_prefix1">Horas Laboradas:</label>
                        <input type='text' placeholder='Ingresa Cantidad de Horas' name='horas' value={horas} onChange={handleChange} />
                    </div>
                
                    <button onClick={handleSave} className='btn purple'>Calcular y Guardad</button>
                </>)


            }
        </div>
    )
}

export default FormAdd