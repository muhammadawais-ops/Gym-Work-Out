import https from 'https';

const checkUrl = (url) => {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', () => resolve({ url, status: 'error' }));
  });
};

async function run() {
  const urls = [
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Chest_Press_Machine/exercise.gif",
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Treadmill/exercise.gif",
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/exercise.gif"
  ];
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res);
  }
}
run();
