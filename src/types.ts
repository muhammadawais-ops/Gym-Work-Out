/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  machine?: string;
  reps?: string;
  sets?: string;
  duration?: string;
  angle?: string;
  tip?: string;
  imageUrl?: string;
}

export interface DietMeal {
  type: string;
  items: string[];
  costNote?: string;
}

export interface Progress {
  startWeight: number;
  currentWeight: number;
  targetWeight: number;
  daysRemaining: number;
}
