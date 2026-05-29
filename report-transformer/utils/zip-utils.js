const FILE = require("fs");
const ARCHIVER = require("archiver");


function toZip(zipFilePath, files){

    return new Promise((resolve, reject) =>{
        const OUTPUT = FILE.createWriteStream(zipFilePath);

        const ARCHIVE = ARCHIVER("zip", {
         zlib: { level: 9 }
        });

        OUTPUT.on("close", () => {
            resolve();
        });

        ARCHIVE.on("error", err => {
            reject(err);
        });

        ARCHIVE.pipe(OUTPUT);

        files.forEach(file => {
            ARCHIVE.file(file.path, {
                name: file.name
            })
        });

        ARCHIVE.finalize();
    });
}

module.exports = {
    toZip
};