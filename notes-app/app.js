// We're calling require, which is going to load in the fs module. The fs module is built right into Node, so this is going to work for any Node script.What do we do with the return value?We store it on the fs variable.
const fs = require('fs')


// Down below, we call fs.writefile sync to write some text to the notes .txtfile.
// you can see it created the file
fs.writeFileSync('notes.txt', 'This file was created by Node.js! Creating another line, appending message.')

// Challenge: Append a message to notes.txt
fs.appendFileSync('notes.txt','Creating another line, appending message.')


