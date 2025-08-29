const fs = require('fs')
const chalk = require('chalk')

// const getNotes = () => {
   // return "Your notes..."
// }

const addNote = (title, body) =>{
    const notes = loadNotes()
    // const duplicateNotes = notes.filter((note) => note.title === title)
    const duplicateNote = notes.find((note) => note.title === title)
// const duplicateNotes = notes.filter(function (note) {
// return note.title === title
//     })

// Great for debugging
    // console.log(duplicateNote)
    // console.log(title)

    // ran in node using a special option: node inspect
    // debugger 


    if (!duplicateNote) {
        notes.push({
             title: title,
             body: body
         })   

        saveNotes(notes)
        console.log(chalk.green.inverse('New note added!'))
    } else {
        console.log(chalk.red.inverse('Note title taken!'))
    }
            //saveNotes(notesToKeep)
    }
    
//     if (duplicateNotes.length === 0) {
//     notes.push({
//          title: title,
//          body: body
//      })   

//     saveNotes(notes)
//     console.log(chalk.green.inverse('New note added!'))
//         //saveNotes(notesToKeep)
//     } else {
//         console.log(chalk.red.inverse('Note title taken!'))
//     }
// }

// using arrow function we are going to remove the title
const removeNote = (title) =>{
    // taking the loadNotes an store it into the notes constant
    const notes = loadNotes ()
    // create new array and filtering it, 
    const notesToKeep = notes.filter((note) => note.title !== title)
    
    //checks if a note was actually removed
    if (notes.length > notesToKeep.length) {
        console.log(chalk.green.inverse('Note removed!'))
        saveNotes(notesToKeep)
    } else {
        console.log(chalk.red.inverse('No note found!'))
    }
}

const listNotes = () => {
    const notes = loadNotes()
    
    console.log(chalk.inverse('Your notes'))
    
    notes.forEach((note) => {
        console.log(note.title)
    })

}

const readNote = (title) => {
    const notes = loadNotes()
    const note = notes.find((note) => note.title === title)

    if (note) {
        console.log(chalk.inverse(note.title))
        console.log(note.body)
    } else {
        console.log(chalk.red.inverse('Note not found!'))
    }
}

const saveNotes = (notes) => {
    const dataJSON = JSON.stringify(notes)
    fs.writeFileSync('notes.json', dataJSON)
}

const loadNotes = () => {
    const dataJSON = JSON.stringify(notes)
    fs.writeFileSync('notes.json', dataJSON)
}

const loadNotes = () => {
    try {
        const dataBuffer = fs.readFileSync('notes.json')
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
 } catch (e) {
        return []
}
}

// allows for making references for other files to use
module.exports = {
    // getNotes: getNotes,
    addNote: addNote,
    removeNote: removeNote,
    listNotes: listNotes,
    readNote: readNote
}