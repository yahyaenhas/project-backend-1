// app.js
const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");

const argv = yargs(hideBin(process.argv));
const notes = require("./co");

// Add Command
argv.command({
    command: "add",
    describe: "Add new person",

    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "string"
        },

        fname: {
            describe: "First Name",
            demandOption: true,
            type: "string"
        },

        lname: {
            describe: "Last Name",
            demandOption: true,
            type: "string"
        },

        city: {
            describe: "City",
            demandOption: true,
            type: "string"
        },

        age: {
            describe: "Age",
            demandOption: true,
            type: "number"
        }
    },

    handler: (argv) => {

        notes.add(
            argv.id,
            argv.fname,
            argv.lname,
            argv.city,
            argv.age
        );

        // console.log("Person Added Successfully");
    }
});
argv.command({
    command: "delete",
    describe: "Delete a person",
    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "string"
        }
    },
    handler: (argv) => {
        notes.del(argv.id);
        // console.log("Person Deleted Successfully");
    }
});
argv.command({
    command: "read",
    describe: "List all people",
    builder: {
        name: {
            describe: "Person name",
            demandOption: true,
            type: "string"
        }
    },
    handler: (argv) => {
        notes.read(argv.name);
       
    }
});
argv.parse();