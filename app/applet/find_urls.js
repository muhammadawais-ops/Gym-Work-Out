const https = require('https');
const urls = [
  "https://fitnessprogramer.com/wp-content/uploads/2021/02/Treadmill.gif",
  "https://fitnessprogramer.com/wp-content/uploads/2021/04/Elliptical-Cross-Trainer.gif",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Chest_Press_Machine/exercise.gif",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Butterfly/exercise.gif",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Cable_Triceps_Pushdown/exercise.gif",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Plank/exercise.gif",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Front_Plank/exercise.gif",
  "https://fitnessprogramer.com/wp-content/uploads/2015/11/Bodyweight-Squat.gif",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Squat/exercise.gif"
];
urls.forEach(url => {
  https.get(url, (res) => {
    console.log(res.statusCode + " " + url);
  });
});
