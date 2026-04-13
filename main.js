const { app, BrowserWindow, screen } = require("electron/main");

const createWindow = () => {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  const winWidth = 600;
  const winHeight = 300;

  // center horizontally
  const x = Math.floor((width - winWidth) / 2);

  // Rainmeter-style vertical position (top-third)
  const y = Math.floor(height * 0.12) - 170;

  const win = new BrowserWindow({
    width: winWidth,
    height: winHeight,
    x,
    y,
    transparent: true,
    frame: false,
    resizable: false,
    movable: false,
    focusable: false,
    skipTaskbar: true,
  });

  // click-through 
  win.setIgnoreMouseEvents(true, { forward: true });
  win.loadFile("index.html");
};

app.whenReady().then(() => {
  createWindow();

  if (app.isPackaged) {
    app.setLoginItemSettings({
      openAtLogin: true,
      path: process.execPath
    });
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});