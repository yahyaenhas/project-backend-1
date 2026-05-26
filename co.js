const fs = require("fs");

let add = (id, fname, lname, city, age) => {
    
    let data = load();
    data_del = data.filter((person) => {
        return person.id === id;
    });
    if (data_del.length > 0) {
        console.log("ID already exists");
        return;
    }else {
   
    data.push({
        id,
        fname,
        lname,
        city,
        age
    });
   }
   
    save(data);
};

var load = () => {
    try {
        let dataBuffer = fs.readFileSync("node.json");
        let dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    }
    catch (e) {
        return [];
    }
};

var save = (data) => {
    let dataJSON = JSON.stringify(data);
    fs.writeFileSync("node.json", dataJSON);
};
let del = (id) => {
    let data = load();
    data = data.filter((person) => {
        return person.id === id;
    });
    if (data.length === 0) {
        if(id ==="all"){
            save([]);
            console.log("All people deleted successfully");
            return;
        }else {
        console.log("ID not found");
        return;
        }
    }else {
    data = data.filter((person) => {
        return person.id !== id;
    });
    console.log("Person Deleted Successfully");
   }
    save(data);
}

let read = (name) => {
    let data = load();
    data = data.filter((person) => {
        return person.fname + 
         person.lname === name;
    });
    if (data.length === 0) {
        
        console.log("Person not found");
        return;
    }else {
    console.log(data);
}
    
}
module.exports = {
    add,
    del,
    read
};