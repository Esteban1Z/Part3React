import express from 'express'
import morgan from 'morgan'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))
app.use(express.static('dist'))

morgan.token('body', (request) => {
  return JSON.stringify(request.body)
})

app.use(morgan(':method :url :status :body'))

let persons = [
    { 
      "id": 1,
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": 2,
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": 3,
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": 4,
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
    
]
  

const generateId = () => {
  const maxId = persons.length > 0
    ? Math.max(...persons.map(p => p.id))
    : 0

  return maxId + 1
}
    
app.get('/api/persons', (request, response) => {
  response.json(persons)
})

const hora = new Date().toLocaleTimeString([], {
  hour: "2-digit",
  minute: "2-digit",
});

app.get('/info', (request, response) => {
  response.send(`<p>Phonebook has info for ${persons.length} people</p><p>${hora}</p>`)
})


app.get('/api/persons/:id', (request, response) => {
 const id = Number(request.params.id)
 const person = persons.find(p => p.id === id)
 
 if (!person) {
   return response.status(404).end()
 }
 
 response.json(person)
})

app.post('/api/persons', (request, response) =>{

const { name, number } = request.body

  
  if (!number || !name) {
    return response.status(400).json({ 
      error: 'content missing' 
    })
  }

  if(persons.some(person => person.name === name)){
 return response.status(400).json({ error: 'name must be unique' })
  }

const person = {
  name,
  number,
  id: generateId(),
}

  persons = persons.concat(person)

  response.json(person)

})

app.delete('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)

  persons = persons.filter(person => person.id !== id)
  response.status(204).end()
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
