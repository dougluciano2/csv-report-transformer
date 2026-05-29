const { app, BrowserWindow } = require("electron");
const PATH =  require("path");

function createWindow(){
    const WIN = new BrowserWindow({
        width: 900,
        height: 600,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    WIN.loadFile(PATH.join(__dirname, "frontend", "index.html"));
    WIN.webContents.openDevTools();
}

app.whenReady().then(() => {
    createWindow();
});