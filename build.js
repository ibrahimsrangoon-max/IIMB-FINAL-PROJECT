const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname);
const DIST_DIR = path.join(ROOT_DIR, "dist");

fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });

const filesToCopy = ["index.html", "README.txt"];
for (const fileName of filesToCopy) {
    const src = path.join(ROOT_DIR, fileName);
    const dest = path.join(DIST_DIR, fileName);
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
    }
}

const dirsToCopy = ["pages", "css", "js", "assets"];
for (const dirName of dirsToCopy) {
    const srcDir = path.join(ROOT_DIR, dirName);
    const destDir = path.join(DIST_DIR, dirName);
    if (fs.existsSync(srcDir)) {
        fs.cpSync(srcDir, destDir, { recursive: true, force: true });
    }
}

console.log("Static site built cleanly into dist/");
