const FILE = require("fs");

const {
    EVENT_01_HEADERS,
    EVENT_02_HEADERS,
    EVENT_03_HEADERS,
    EVENT_04_HEADERS,
    EVENT_05_HEADERS
} = require("../configuration/event-headers");

const { stringCleaner } = require("../utils/string-utils")

function toCSV(fileName, headers, rows){

    const CSV = [
        headers.join(","),
        ...rows.map(r => 
            headers.map( (_, i) => `"${stringCleaner(r[i] || "")}"` ).join(",")
        )
    ].join("\n");

    FILE.writeFileSync(fileName, CSV, "utf-8");
}

function exportEventFiles(inputFilePath, outputDir){

    const FILE_CONTENT = FILE.readFileSync(inputFilePath, "utf-8");

    const LINES = FILE_CONTENT.split("\n");

    const EVENT_01_ROWS = [];
    const EVENT_02_ROWS = [];
    const EVENT_03_ROWS = [];
    const EVENT_04_ROWS = [];
    const EVENT_05_ROWS = [];

    for (const LINE of LINES){
        
        if (!LINE.trim()) continue;

        const COLUMS = LINE.split(",");

        const EVENT = stringCleaner(COLUMS[0]);

        if (EVENT === "01") EVENT_01_ROWS.push(COLUMS);
        if (EVENT === "02") EVENT_02_ROWS.push(COLUMS);
        if (EVENT === "03") EVENT_03_ROWS.push(COLUMS);
        if (EVENT === "04") EVENT_04_ROWS.push(COLUMS);
        if (EVENT === "05") EVENT_05_ROWS.push(COLUMS);
    }

    toCSV(`${outputDir}/evento01.csv`, EVENT_01_HEADERS, EVENT_01_ROWS);
    console.log(`Evento 01: ${EVENT_01_ROWS.length} registros exportados.`);

    toCSV(`${outputDir}/evento02.csv`, EVENT_02_HEADERS, EVENT_02_ROWS);
    console.log(`Evento 02: ${EVENT_02_ROWS.length} registros exportados.`);

    toCSV(`${outputDir}/evento03.csv`, EVENT_03_HEADERS, EVENT_03_ROWS);
    console.log(`Evento 03: ${EVENT_03_ROWS.length} registros exportados.`);

    toCSV(`${outputDir}/evento04.csv`, EVENT_04_HEADERS, EVENT_04_ROWS);
    console.log(`Evento 04: ${EVENT_04_ROWS.length} registros exportados.`);

    toCSV(`${outputDir}/evento05.csv`, EVENT_05_HEADERS, EVENT_05_ROWS);
    console.log(`Evento 05: ${EVENT_05_ROWS.length} registros exportados.`);

    return {

    success: true,
    files: [
        "evento01.csv",
        "evento02.csv",
        "evento03.csv",
        "evento04.csv",
        "evento05.csv"
    ]
};
}

module.exports = {
    exportEventFiles
};