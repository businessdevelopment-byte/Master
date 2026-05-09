const fs = require('fs');
const path = require('path');

const replacements = {
    'bg-indigo-': 'bg-sky-',
    'text-indigo-': 'text-sky-',
    'border-indigo-': 'border-sky-',
    'bg-blue-': 'bg-sky-',
    'text-blue-': 'text-sky-',
    'border-blue-': 'border-sky-',
    'ring-indigo-': 'ring-sky-',
    'ring-blue-': 'ring-sky-'
};

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

walkDir('src', (filePath) => {
    if (filePath.endsWith('.jsx')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let newContent = content;
        for (let [old, replace] of Object.entries(replacements)) {
            newContent = newContent.split(old).join(replace);
        }
        if (newContent !== content) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`Updated: ${filePath}`);
        }
    }
});
