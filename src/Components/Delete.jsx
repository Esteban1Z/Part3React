import personservices from '../services/persons'

const deletePersonof = (id, name, persons, setPersons, setSuccessMessage, setErrorMessage) => {
    if (window.confirm(`Delete ${name} ?`)) {
        personservices
            .erase(id)
            .then(() => {
                setPersons(persons.filter(p => p.id !== id))
                
                // Activa el mensaje de éxito (usará la clase .successMessage)
                if (setSuccessMessage) {
                    setSuccessMessage(`Deleted ${name}`)
                    setTimeout(() => {
                        setSuccessMessage(null)
                    }, 5000)
                }
            })
            .catch(error => {
                // Activa el mensaje de error (usará la clase .errorMessage)
                if (setErrorMessage) {
                    setErrorMessage(`Information of ${name} has already been removed from server`)
                    setTimeout(() => {
                        setErrorMessage(null)
                    }, 5000)
                }
                setPersons(persons.filter(p => p.id !== id))
            })
    }
}

export default deletePersonof