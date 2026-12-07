import deletePersonof from "./Delete"

const Persons = ({ persons, setPersons, setSuccessMessage, setErrorMessage }) => {
  return (
    <div>
      <ul>
        {persons.map((person) => (
          <li key={person.id || person.name}>
            {person.name} {person.number}
            <button onClick={() => deletePersonof(person.id, person.name, persons, setPersons, setSuccessMessage, setErrorMessage)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Persons