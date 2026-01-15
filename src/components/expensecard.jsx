import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan, faPenToSquare } from '@fortawesome/free-solid-svg-icons'

const Expensecard = ({ data, no, onDelete, onEdit }) => {
   

  const handleEditClick = () => {
    console.log('Expensecard edit clicked', data);
    if (onEdit) onEdit(data);
  };

  return (
    <tr>
      <td className='border text-center py-3 p-2 text-xl'>{no}</td>
      <td className='border text-center py-3 p-2 text-xl'>₹{data.price}</td>
      <td className='border text-center py-3 p-2 text-xl'>{data.description}</td>
      <td className='border text-center py-3 p-2 text-xl'>{data.date}</td>
      <td className='border text-center py-3 p-2 text-xl'>{data.time}</td>
      <td className='border text-center py-3 p-2 text-xl'>{data.category}</td>

      <td className='border text-center py-3 p-3 text-xl font-bold'>
        <p className={
        data.type === 'expense'
        ? ' text-red-600 p-3  bg-red-200 rounded-4xl'
          : ' text-green-600 p-3  bg-green-200 rounded-4xl'
      }>{data.type}</p>
      </td>

      <td className='border text-center py-3 p-2 text-xl'>
        <button onClick={() => onDelete(data.id)}>
          <FontAwesomeIcon icon={faTrashCan} />
        </button>
      </td>

      <td className='border text-center py-3 p-2'>
        <button onClick={handleEditClick}>
          <FontAwesomeIcon icon={faPenToSquare} />
        </button>
      </td>
    </tr>
  )
}

export default Expensecard
