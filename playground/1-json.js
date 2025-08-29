import fs from 'fs'

// const book = {
//     title: 'Ego is the Enemy',
//     author: 'Ryan Holiday',
//     publisher: { name: 'Penguin' }
// }

// const bookJSON = JSON.stringify(book)
// // '{"title":"Ego is the Enemy","author":"Ryan Holiday","publisher":{"name":"
// console.log((bookJSON))

// // book json string NOT object

// const parsedData = JSON.parse(bookJSON)
// console.log(parsedData.author) // Ryan Holiday

// const bookJSON = JSON.stringify(book)
// fs.writeFileSync('1-json.json', bookJSON)

// const dataBuffer = fs.readFile('1-json.json')
// const dataJSON = dataBuffer.toString()
// const data = JSON.parse(dataJSON)
// console.log(data.title)


// Challenge: Work with JSON and the file system
// taking the information from the json
const dataBuffer = fs.readFileSync('1-json.json')
// declares a constant variable to store the result
const dataJSON = dataBuffer.toString()
// built-in JavaScript method that takes a JSON string and converts it into a JavaScript object
const user = JSON.parse(dataJSON)

// modifying each property
user.name = 'Gunther'
user.age = 54

// converting back to stringg an stores it
const userJSON = JSON.stringify(user)
fs.writeFileSync('1-json.json', userJSON)