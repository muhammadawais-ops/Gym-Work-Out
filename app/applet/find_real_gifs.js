import https from 'https';

https.get('https://api.github.com/repos/yuhonas/free-exercise-db/git/trees/main?recursive=1', {headers: {'User-Agent': 'Node-App'}}, res => {
  let d = '';
  res.on('data', c => d+=c);
  res.on('end', () => {
    try {
      const data = JSON.parse(d);
      if(data.tree) {
        const gifs = data.tree.filter(x => x.path.endsWith('.gif')).map(x => x.path);
        console.log("GIFS FOUND:", gifs.length);
        console.log("Treadmill:", gifs.filter(x => x.toLowerCase().includes('tread')));
        console.log("Elliptical:", gifs.filter(x => x.toLowerCase().includes('elliptical')));
        console.log("Chest Press:", gifs.filter(x => x.toLowerCase().includes('chest')));
        console.log("Squat:", gifs.filter(x => x.toLowerCase().includes('squat')));
        console.log("Crunch:", gifs.filter(x => x.toLowerCase().includes('crunch')));
        console.log("Plank:", gifs.filter(x => x.toLowerCase().includes('plank')));
      } else {
        console.log("No tree found:", d.substring(0, 200));
      }
    } catch(e) {
      console.log("Parse error:", e);
    }
  });
});
