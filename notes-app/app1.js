// import chalk from 'chalk';

// const validator = require('validator')
// const add = require('./utils.js')

// require('./utils.js')

// const name = 'Sally'

// const sum = add(4,-2)
// So in this case, we exported a function from one file. We then loaded it in with require in a separate file.
//console.log(sum)


//Challenge: Define and use a function in a new file
// const getNotes = require('./notes.js')

// So in this case, we exported a function from one file. We then loaded it in with require in a separate file.
// console.log(getNotes)

// console.log(validator.isEmail('andrew@example.com'))

//Challenge: Use the chalk library in your project

// const greenMsg = chalk.red.inverse.bold('Error!');
// console.log(greenMsg);

// 8-26 Learned require doesn't work with ES6 modules, so we have to use import/export.
// So we switched to import/export syntax.
import chalk from 'chalk';
import getNotes from './notes.js'; // Ensure file extension is included
import yargs from 'yargs';

// const msg = getNotes();
// console.log(msg);

// const greenMsg = chalk.blue.inverse.bold('Success!');
// console.log(greenMsg);

// process.argv works the same in ESM
// console.log(process.argv[2]);

// Added in type because we are using import/export syntax
// "type": "module"

//--------------------
//const command = process.argv[2]

// Challenge: Use chalk to provide useful logs for remove

// Challenge: Wire up removeNote

// Goal: Refactor all functions

// Goal: Wire up list command

// Customize yargs version
yargs.version('1.1.0')


// Create add command
// Registers new command, taking object as an arugement
yargs.command({
    // giving the command it's name
    command: 'add',
    // gives description 
    describe: 'Add a new note',
    builder: {
        // defines options or arguement that is expected
        title: {
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        },
        body: {
            describe: 'Note body',
            demandOption: true,
            type: 'string'
        }
    },
    // this is execute when the add command is invoked
    handler(argv) {
        notes.addNotes(argv.title, argv.body)    }
})


// Create remove command
yargs.command({
    command: 'remove',
    describe: 'Remove a note',
    builder: {
        title: {
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv) {
        notes.removeNote(argv.title)
    }
})


// add, remove, read, list

// Challenge Add two new commands, read and list

// Challenge: Setup command option and function

// Create list command
yargs.command({
    command: 'list',
    describe: 'List your notes',
    handler () {
        notes.listNotes()
        console.log('Listing out all notes!')
    }
})

// Create read command
yargs.command({
    command: 'read',
    describe: 'Read a note',
    builder: {
        title: {
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        }
    },
    handler (argv) {
        notes.readNote(argv.title)
    }
})

// Set up another property called builer to add options for the command

// console.log(process.argv)
// console.log(yargs.argv)

// takes the command-line arguments and process them
yargs.parse()



// Ask Juan why this didn't work properly.
// if (command === 'add') {
//     console.log('Adding note!')
// } else if (command === 'remove') {
//     console.log('Removing note!')
// }

// YARGS ISNT WORKING AT ALL NEED HELP SOS

// Challenge: Add an option to yargs