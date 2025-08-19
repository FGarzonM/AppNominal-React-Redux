import React from 'react'
import { useDispatch } from 'react-redux';
import { borrarRegistro} from '../actions/nominal';

const Element = ({ data }) => {
    const { fecha, pago,id } = data;
    const date = fecha.toDate ? fecha.toDate() : fecha;
    const fechaFormat = `${date.getDate()}/${date.toLocaleString("es-ES", { month: "long" })}/${date.getFullYear()}`

    const dispatch = useDispatch();

    const handleDelete = () =>{
        dispatch(borrarRegistro(id))
    }


    return (
        <>
            <td>{fechaFormat.toString()}</td>
            <td>${pago}</td>
            <td><button onClick={handleDelete} className='btn red'><i className='material-icons'>delete_forever</i></button></td>
        </>
    )
}

export default Element