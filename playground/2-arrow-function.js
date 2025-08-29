// const square = function (x) {
//     return x * x
// }

// const square = (x) => {
//     return x * x
// }

//This is another way to write it using arrow functions.

// const square = (x) => x * x

// console.log(square(2))

const event = {
    name: 'Birthday Party',
    guestList: ['Andrew', 'Jen', 'Mike'],
    printGuestList() {
        console.log('Guest list for ' + this.name)
        // iterates over each element using the forEach method and logs a message.
        this.guestList.forEach(guest => {
            console.log(guest + ' is attending ' + this.name)
        });
    }
};

    event.printGuestList()

    