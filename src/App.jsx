import { useState, useEffect } from "react"
import Persons from "./Components/Persons"
import Filter from "./Components/Filter"
import PersonsForm from "./Components/Personsform"
import personservices from './services/persons'
import notification from './Components/Notification'

const App = () => {
  const [filter, setFilter] = useState('')
  const [persons, setPersons] = useState([])
  const [successMessage, setSuccessMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    personservices
      .getAll()
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const personsToShow = persons.filter(person => person.name.includes(filter))

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      
      {/* Las notificaciones se muestran aquí arriba */}
      <notification.ErrorNotification errorMessage={errorMessage} />
      <notification.SuccessNotification successMessage={successMessage} />

      <Filter filter={filter} handleFilterChange={handleFilterChange} />
      
      {/* Pasamos setSuccessMessage y setErrorMessage como props */}
      <PersonsForm 
persons={personsToShow} 
  setPersons={setPersons} 
  setSuccessMessage={setSuccessMessage} 
  setErrorMessage={setErrorMessage}
      />

      <h2>Numbers</h2>
      <Persons persons={personsToShow} setPersons={setPersons} setErrorMessage={setErrorMessage} />
    </div>
  )
}

export default App