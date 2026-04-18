const https = require('https');

const checkUrl = (url) => {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (err) => resolve({ url, status: err.message }));
  });
};

async function run() {
  const urls = [
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Treadmill/exercise.gif",
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lat_Pulldown/exercise.gif"
  ];
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res);
  }
}
run();
