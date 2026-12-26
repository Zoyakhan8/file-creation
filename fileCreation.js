import readline from "readline";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";
import { dirname } from "path";
//creating interface for readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
//current directory
const dirnames = dirname(fileURLToPath(import.meta.url))
//Create a file
const addFile = () => {
    rl.question("Write file name ", (fileName) => {
        console.log("File name : ", fileName)
        const data = rl.question("Write file content ", (data) => {
            console.log("data : ", data);
            const filePath = path.join(dirnames, fileName);
            const writeFile = async () => {
                try {
                    await fs.writeFile(filePath, data, "utf-8");
                    console.log(`File ${fileName} is created !!!!!!!!!!`)
                } catch (err) {
                    console.log(err)
                }
                showMenu();
            }
            writeFile();
        })
    })
}
//VIEW ALL FILE IN CURRENT DIRECTORY
const showFiles = async () => {
    const files = await fs.readdir(dirnames);
    console.log("Files in current directory:");
    files.forEach((file, index) => {
        console.log(`${index + 1}. ${file}`);
    });
};
//UPDATE FILE WITH EXISTING DATA
const updateFile = () => {
    console.log("----files in current directory---")
    showFiles();
    rl.question("which file you want to update ", (fileName) => {
        console.log("File name : ", fileName)
        const updatedData = rl.question("Write updated file content ",(data) => {
            console.log("data : ", data);
            const filePath =  path.join(dirnames, fileName);
            const updatedFile = async () => {
                try {
                    await fs.appendFile(filePath,"\n" + data, "utf-8");
                    console.log(`File ${fileName} is updated !!!!!!!!!!`)
                } catch (err) {
                    console.log(err)
                }
                showMenu();
            }
            updatedFile();
        })
    })
}
//DELETING A FILE
const deleteFile = () => {
    console.log("----files in current directory---")
    showFiles();
    rl.question("which file you want to delete ", (fileName) => {
        console.log("File name : ", fileName)
        const filePath = path.join(dirnames, fileName);
        const deletedFile = async () => {
            try {
                await fs.unlink(filePath);
                console.log(`File ${fileName} is deleted !!!!!!!!!!`)
            } catch (err) {
                console.log(err)
            }
            showMenu();
        }
        deletedFile();
    })
}
//OPTIONS
const handleInput = (option) => {
    if (option === "1") {
        addFile();
    } else if (option === "2") {
        updateFile();
    } else if (option === "3") {
        deleteFile();
    } else if (option === "4") {
        console.log("Exiting..............")
        rl.close();
    } else {
        console.log("invalid option")
        rl.close();
    }
}
//MENU
const showMenu = () => {
    console.log("1.Add a File ");
    console.log("2.Update a File ");
    console.log("3.Delete a File ");
    console.log("4.Exiting ");
    rl.question("Choose an option ", handleInput)
}
showMenu()