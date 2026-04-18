/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WorkoutDay, DietMeal } from './types';

export const WEEKLY_PLAN: WorkoutDay[] = [
  {
    day: "Monday",
    focus: "Chest & Triceps (Push Day)",
    exercises: [
      { name: "Treadmill", duration: "15 min", tip: "Brisk walk at 5.5-6.0 speed", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/1.jpg" },
      { name: "Elliptical", duration: "20 min", tip: "Level 4-6 intensity", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Elliptical_Trainer/1.jpg" },
      { name: "Chest Press Machine", machine: "Chest Press", sets: "3", reps: "12", angle: "Sit straight, keep elbows slightly below shoulder level, push forward and exhale.", tip: "Don't lock your elbows at the end.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Cable_Chest_Press/1.jpg" },
      { name: "Pec Deck Fly", machine: "Butterfly Machine", sets: "3", reps: "12", angle: "Elbows at 90 degrees, bring hands together in front of your chest.", tip: "Squeeze your chest at the middle.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Butterfly/1.jpg" },
      { name: "Tricep Pushdown", machine: "Cable Pull Down", sets: "4", reps: "12", angle: "Keep elbows glued to your sides, push the bar down to your thighs.", tip: "Only your forearms should move.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Triceps_Pushdown_-_V-Bar_Attachment/1.jpg" }
    ]
  },
  {
    day: "Tuesday",
    focus: "Back & Biceps (Pull Day)",
    exercises: [
      { name: "Treadmill", duration: "15 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/1.jpg" },
      { name: "Elliptical", duration: "20 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Elliptical_Trainer/1.jpg" },
      { name: "Lat Pulldown", machine: "Lat Pulldown", sets: "3", reps: "12", angle: "Pull the bar down to your upper chest, lean slightly back.", tip: "Imagine pulling with your elbows, not hands.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Wide-Grip_Lat_Pulldown/1.jpg" },
      { name: "Seated Row", machine: "Rowing Machine", sets: "3", reps: "12", angle: "Keep back straight, pull handle towards your belly button.", tip: "Don't use momentum from your lower back.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Seated_Cable_Rows/1.jpg" },
      { name: "Bicep Cable Curls", machine: "Cable Station", sets: "4", reps: "12", angle: "Hold the low cable bar, curl upwards towards shoulders.", tip: "Keep your upper arms still.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Standing_Biceps_Cable_Curl/1.jpg" }
    ]
  },
  {
    day: "Wednesday",
    focus: "Legs & Abs",
    exercises: [
      { name: "Treadmill", duration: "15 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/1.jpg" },
      { name: "Elliptical", duration: "20 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Elliptical_Trainer/1.jpg" },
      { name: "Leg Press", machine: "Leg Press", sets: "4", reps: "12", angle: "Feet shoulder width apart on the platform, push away but don't lock knees.", tip: "Lower the platform slowly for better results.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Leg_Press/1.jpg" },
      { name: "Leg Extensions", machine: "Leg Extension Machine", sets: "3", reps: "15", angle: "Sit back, extend legs straight out.", tip: "Go slow on the way down.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Leg_Extensions/1.jpg" },
      { name: "Leg Curls", machine: "Lying Leg Curl", sets: "3", reps: "15", angle: "Lie face down, curl legs towards your glutes.", tip: "Keep your hips pressed against the machine.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Lying_Leg_Curls/1.jpg" },
      { name: "Crunches", machine: "Floor/Mat", sets: "4", reps: "15", tip: "Focus on squeezing your stomach.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Crunches/1.jpg" }
    ]
  },
  {
    day: "Thursday",
    focus: "Shoulders & Full Cardio",
    exercises: [
      { name: "Treadmill", duration: "20 min", tip: "Increase incline slightly", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/1.jpg" },
      { name: "Elliptical", duration: "25 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Elliptical_Trainer/1.jpg" },
      { name: "Shoulder Press", machine: "Shoulder Press Machine", sets: "3", reps: "12", angle: "Sit tall, push weights directly upwards.", tip: "Lower slowly to ear level.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Seated_Barbell_Military_Press/1.jpg" },
      { name: "Lateral Raises", machine: "Dumbbells/Machine", sets: "3", reps: "15", angle: "Raise arms out to the sides like wings.", tip: "Keep a slight bend in your elbows.", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Power_Partials/1.jpg" }
    ]
  },
  {
    day: "Friday",
    focus: "Chest & Back (Superset)",
    exercises: [
      { name: "Treadmill", duration: "15 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/1.jpg" },
      { name: "Elliptical", duration: "20 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Elliptical_Trainer/1.jpg" },
      { name: "Chest Press", machine: "Incline Chest", sets: "3", reps: "15", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Cable_Chest_Press/1.jpg" },
      { name: "Lat Pulldown", machine: "Lat Pulldown", sets: "3", reps: "15", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Wide-Grip_Lat_Pulldown/1.jpg" },
      { name: "Plank", machine: "Mat", sets: "4", duration: "1 min", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Plank/1.jpg" }
    ]
  },
  {
    day: "Saturday",
    focus: "High Intensity Cardio",
    exercises: [
      { name: "Treadmill", duration: "30 min", tip: "Intervals: 2 min walk, 1 min fast walk/slow jog", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/1.jpg" },
      { name: "Elliptical", duration: "30 min", tip: "High resistance", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Elliptical_Trainer/1.jpg" },
      { name: "Bodyweight Squats", sets: "4", reps: "15", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Bodyweight_Squat/1.jpg" }
    ]
  },
  {
    day: "Sunday",
    focus: "Active Recovery",
    exercises: [
      { name: "Stretching", duration: "20 min", tip: "Focus on legs and back", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/All_Fours_Quad_Stretch/1.jpg" },
      { name: "Brisk Walk", duration: "30 min", tip: "Outdoors or Treadmill", imageUrl: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/master/exercises/Walking/1.jpg" }
    ]
  }
];

export const BUDGET_DIET: DietMeal[] = [
  {
    type: "Breakfast",
    items: [
      "1 Whole Wheat Roti or Dalia (Porridge)",
      "1 Boiled Egg (If possible, or skip and use 1/2 cup Boiled Kala Chana)",
      "Green Tea or Black Coffee (No sugar)"
    ],
    costNote: "Kala Chana (Black Chickpeas) are very cheap and high in protein."
  },
  {
    type: "Lunch",
    items: [
      "1 Mid-sized Roti or 1 cup Brown/Simple Rice",
      "1 big bowl of Dal (Moong/Masoor) - thick consistency",
      "Seasonal Salad (Cucumber/Cabbage) - mandatory for fiber"
    ],
    costNote: "Dal is the best budget protein source."
  },
  {
    type: "Evening Snack",
    items: [
      "Roasted Makhana or Handful of Roasted Chana",
      "Spiced Buttermilk (Lassi with zero sugar and water)"
    ]
  },
  {
    type: "Dinner",
    items: [
      "Large bowl of Vegetable Soup or Mix Sabzi (No Potato)",
      "Remaining Dal from lunch or Soya Chunks Stir-fry",
      "Skip Roti if possible, or take only half."
    ],
    costNote: "Soya Chunks are extremely cheap and have huge protein (20-30g per 50g)."
  }
];

export const MACHINE_GUIDE = [
  { name: "Chest Press", description: "Target: Chest. Sit firmly, push the handles forward until arms are extended but not locked." },
  { name: "Lat Pulldown", description: "Target: Upper Back. Grip the bar wide, pull it down to your chin while puffing your chest out." },
  { name: "Leg Press", description: "Target: Quads/Glutes. Place feet on platform, push away by extending legs, keeping heels flat." },
  { name: "Bicep Curl Station", description: "Target: Biceps. Keep elbows fixed on the pad or sides, curl weight towards shoulders." }
];
