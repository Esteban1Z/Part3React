import { useState } from "react"
import personservices from '../services/persons'

// Recibes setSuccessMessage y setErrorMessage por props
const Personsform = ({ persons, setPersons, setSuccessMessage, setErrorMessage }) => {

    const [newPersons, setNewPersons] = useState('')
    const [newNumbers, setNewNumbers] = useState('')

    const addPerson = (event) => {
        event.preventDefault()
        const nameExist = persons.some(person => person.name === newPersons)
        if (nameExist) {
            alert(`${newPersons} is already added to phonebook`)
            return
        }
        const personObject = {
            name: newPersons,
            number: newNumbers
        }
        
        personservices
            .create(personObject)
            .then(response => {
                setPersons(persons.concat(response.data))
                
                setSuccessMessage(`Added ${response.data.name}`)
                setTimeout(() => {
                    setSuccessMessage(null) // Lo borramos después de 5 segundos
                }, 5000)

                setNewPersons('')
                setNewNumbers('')
            })
            .catch(error => {
                setErrorMessage(`Failed to add ${newPersons}`)
                setTimeout(() => {
                    setErrorMessage(null)
                }, 5000)
            })
    }

    const handleNameChange = (event) => {
        setNewPersons(event.target.value)
    }

    const handleNumberChange = (event) => {
        setNewNumbers(event.target.value)
    }

    return (
        <form onSubmit={addPerson}>
            <div>name: <input value={newPersons} onChange={handleNameChange} /></div>
            <div>number: <input value={newNumbers} onChange={handleNumberChange} /></div>
            <div><button type="submit">add</button></div>
        </form>
    )
}

export default Personsform