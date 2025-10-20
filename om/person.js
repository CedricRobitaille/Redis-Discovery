import { Entity, Schema } from "redis-om"
import client from "./client.js"

// The Entity
class Person extends Entity {};

// Creates a schema for Person
const personSchema = new Schema(Person, {
  firstName: { type: 'string' },
  lastName: { type: 'string' },
  age: { type: 'number' },
  verified: { type: 'boolean' },
  location: { type: 'point' },
  locationUpdated: { type: 'date' },
  skills: { type: 'string[]' },
  personalStatement: { type: 'text' }
})

// Use the client to create a repository just for Persons
export const personRepository = new personRepository(personSchema, client)

// Create the index of the Person
await personRepository.createIndex();