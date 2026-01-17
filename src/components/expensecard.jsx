import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan, faPenToSquare } from '@fortawesome/free-solid-svg-icons'

const Expensecard = ({ data, no, onDelete, onEdit }) => {
   

  const handleEditClick = () => {
    console.log('Expensecard edit clicked', data);
    if (onEdit) onEdit(data);
  };

  return (
    <tr className='border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150'>
      <td className='px-6 py-4 text-sm text-gray-900 font-medium'>{no}</td>
      <td className='px-6 py-4 text-sm font-semibold text-gray-900'>₹{data.price}</td>
      <td className='px-6 py-4 text-sm text-gray-700'>{data.description}</td>
      <td className='px-6 py-4 text-sm text-gray-700'>{data.date}</td>
      <td className='px-6 py-4 text-sm text-gray-700'>{data.time}</td>
      <td className='px-6 py-4 text-sm text-gray-700'>{data.category}</td>

      <td className='px-6 py-4 text-sm font-medium'>
        <span className={`
          inline-block px-3 py-1 rounded-full text-sm font-medium
          ${
            data.type === 'expense'
              ? 'text-red-700 bg-red-100'
              : 'text-green-700 bg-green-100'
          }
        `}>{data.type}</span>
      </td>

      <td className='px-6 py-4 text-center'>
        <div className='flex justify-center gap-2'>
          <button onClick={handleEditClick} className='text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-2 rounded transition-colors duration-150' title='Edit'>
            <FontAwesomeIcon icon={faPenToSquare} className='text-lg' />
          </button>
          <button onClick={() => onDelete(data.id)} className='text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded transition-colors duration-150' title='Delete'>
            <FontAwesomeIcon icon={faTrashCan} className='text-lg' />
          </button>
        </div>
      </td>
    </tr>
  )
}

export default Expensecard
