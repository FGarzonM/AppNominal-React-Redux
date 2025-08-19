import React from 'react'
import { Navbar } from '../components/Navbar'
import FormAdd from '../components/FormAdd'
import { useSelector } from 'react-redux'
import Element from '../components/Element'


export const AppScreen = () => {

  const name = useSelector((state) => state.auth.displayName)

  const data = useSelector((state) => state.nomina.data)

  console.log(data)




  return (
    <>
      <Navbar />
      <div className="container">
        <h1 className='center'>Hola {name}</h1>
        <hr />
        <FormAdd />
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Cantidad</th>
              <th>Borrar</th>
            </tr>
          </thead>
          <tbody>
            {
                data.map((item) => {
                  return <tr className='animate__animated animate__bounce animate__delay-2s' key={item.id}><Element data={item}/></tr>
              })
            }
          </tbody>
        </table>
      </div>


    </>
  )
}
