const { exportEventFile, exportEventFiles } = require("../services/file-exporter");
const PATH = require("path");

const CSV_FILE_INPUT = document.getElementById("csvFile");
const PROCESS_BUTTON = document.getElementById("processButton");
const STATUS_BOX = document.getElementById("status");

PROCESS_BUTTON.addEventListener("click", async()=> {

    const FILE = CSV_FILE_INPUT.files[0];

    if (!FILE) {
        
        STATUS_BOX.className = "alert alert-warning mt-4 mb-0";
        STATUS_BOX.textContent = "Selecione um arquivo CSV antes de processar!";
        return;
    }
    
    const INPUT_FILE_PATH = FILE.path;
    console.log(FILE);
    console.log(FILE.path);
    const OUTPUT_DIR = PATH.join(PATH.dirname(INPUT_FILE_PATH), "exported");

    const RESULT = await exportEventFiles(INPUT_FILE_PATH, OUTPUT_DIR);

    STATUS_BOX.className = "alert alert-success mt-4 mb-0";
    STATUS_BOX.textContent = `Processamento finalizado: ${RESULT.files.length}, arquivos gerados.`;
});