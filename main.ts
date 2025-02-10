// const { app, BrowserWindow } = require('electron')
//
// const createWindow = () => {
//     const win = new BrowserWindow({
//         width: 800,
//         height: 600
//     })
//
//     win.loadURL('http://baidu.com')
// }
//
// app.whenReady().then(() => {
//     createWindow()
// })
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });
    // win.loadFile('dist/index.html');

    win.openDevTools();
    console.log('zzzzzzzzzzzzzzzzzzzzzzz',path.join(__dirname, './dist/index.html'))
    // if (process.env.NODE_ENV === 'development') {
    //    win.loadURL('http://localhost:5173'); // 默认 Vue 开发服务器端口，根据实际情况调整
    // } else {
    //     生产环境下，加载 Vue 项目打包后的 index.html 文件
    //      win.loadFile(path.join(__dirname, '../app/dist/index.html'));
    // }

    const indexPath = path.join(__dirname, './dist/index.html');
    win.loadFile(indexPath);
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', function () {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit();
});