const FILE = require("fs");
const { exportEventFiles } = require("./services/file-exporter");

const INPUT_FILE = "/Users/doug/projetos/csv-report-transformer/report-transformer/file-example/relatorio.csv";
const OUTPUT_DIR = "/Users/doug/projetos/csv-report-transformer/report-transformer/file-example/exported";

if (!FILE.existsSync(INPUT_FILE)) {
    console.error(`Arquivo de entrada não encontrado: ${INPUT_FILE} `);
    process.exit(1);
}

if (!FILE.existsSync(OUTPUT_DIR)){
    FILE.mkdirSync(OUTPUT_DIR);
}

console.log("Lendo o arquivo.......");
console.log("Exportando arquivos por evento.....");

const RESULT = exportEventFiles(INPUT_FILE, OUTPUT_DIR);

console.log("Processamento finalizado!");
console.log(`Arquivos gerados em ${OUTPUT_DIR}`);

console.log(RESULT);



