const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

try {
  execSync('npx -y create-next-app@latest app_temp --typescript --tailwind --eslint --app --src-dir false --import-alias "@/*" --use-npm', { stdio: 'inherit' });
  const temp = path.join(process.cwd(), 'app_temp');
  fs.readdirSync(temp).forEach(file => {
    // skip if there is a conflict (like .git or .agent which exist already in root)
    const target = path.join(process.cwd(), file);
    if (!fs.existsSync(target)) {
      fs.renameSync(path.join(temp, file), target);
    } else if (fs.lstatSync(target).isDirectory() && fs.readdirSync(target).length === 0) {
      fs.rmdirSync(target);
      fs.renameSync(path.join(temp, file), target);
    } else {
       // if conflict, copy contents or rename depending
       if (file === '.gitignore') {
          fs.appendFileSync(target, '\n' + fs.readFileSync(path.join(temp, file), 'utf8'));
       }
    }
  });
  fs.rmSync(temp, { recursive: true, force: true });
  
  // Modify package.json to have correct name
  const pkgPath = path.join(process.cwd(), 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.name = 'sush-v1';
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
  console.log("Success");
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
