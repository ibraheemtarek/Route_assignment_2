const pathModule = require('path');
const fs = require('fs');
const Events = require('events');
const os = require('os');

//question 1
function CurrentFilePath() {
    console.log({ __filename, __dirname });
}

CurrentFilePath()

console.log("===========================")
//question 2
function fileName(path) {
    console.log(pathModule.basename(path));
}

fileName("/user/files/report.pdf")

console.log("===========================")
//question 3
function pathBuilder(obj) {
    console.log(pathModule.format(obj));
}
pathBuilder({ dir: "/folder", name: "app", ext: ".js" })

console.log("===========================")
//question 4
function pathExtension(path) {
    console.log(pathModule.extname(path));
}
pathExtension("/docs/readme.md")

console.log("===========================")
//question 5
function parsePath(path) {
    const { name, ext } = pathModule.parse(path)
    return console.log({ name, ext })
}
parsePath("/home/app/main.js")

console.log("===========================")
//question 6
function isAbsolute(path) {
    console.log(pathModule.isAbsolute(path))
}
isAbsolute("/home/user/file.txt")

console.log("===========================")
//question 7 
function pathJoin(...args) {
    console.log(pathModule.join(...args))
}
pathJoin("src", "components", "App.js")

console.log("===========================")
//question 8
function relativeAbsolute(path) {
    console.log(pathModule.resolve(path))
}
relativeAbsolute("./main.js")

console.log("===========================")
//question 9
function joinTwoPaths(path1, path2) {
    console.log(pathModule.join(path1, path2))
}

joinTwoPaths("/folder1", "folder2/file.txt")
console.log("===========================")

//question 10
async function deleteFile(filePath) {
    try {
        const fileName = pathModule.basename(filePath);
        await fs.promises.rm(filePath);
        console.log(`The ${fileName} is deleted.`);
        console.log("===========================")
    } catch (err) {
        console.error("Error deleting file:", err.message);
        console.log("===========================")
    }
}

deleteFile("file.txt");

//question 11 
function createFolderSync(name) {
    try {
        fs.mkdirSync(name)
        console.log("success")

    } catch (err) {
        console.log(err)
    }
}
createFolderSync("test")

console.log("===========================")

//question 12
const emitter = new Events()
emitter.on("start", () => {
    console.log("Welcome event triggered ")
})
emitter.emit("start")

//question 13
emitter.on("login", (user) => {
    console.log(`user logged in: ${user}`)
})
emitter.emit("login", "Ahmed")

//question 14
function readFileSync(fileName) {
    try {
        const data = fs.readFileSync(fileName, "utf-8")
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}
readFileSync("./notes.txt")

//question 15
function writeToFile(fileName, data) {
    fs.writeFile(fileName, data, (err) => {
        if (err) {
            console.log(err)
        }
    })
}
writeToFile("./async.txt", "Async save")

//question 16
function exists(fileName) {
    return fs.existsSync(fileName)
}

console.log(exists("./async.txt"))

//question 17
function getOS() {
    console.log({ platform: os.platform(), arch: os.arch() })
}
getOS()