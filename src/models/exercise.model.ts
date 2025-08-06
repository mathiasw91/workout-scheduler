import { formatDateForPrint, getEarliestDate, getToday } from '../util/date.util';

export type Exercise = {
  id: string;
  name: string;
  category: string;
  lastTrained: string;
  lastTrainedFormatted: string;
  trainedToday: boolean;
  scheduledForToday: boolean;
};

export async function fetchExerciseList(url: string) {
  const list = await fetch(url).then(res => res.json())
  return mapInitialExercises(list) 
};

export function mapInitialExercises(data: Record<string, string[]>) {
  const exercises: Exercise[] = [];
  Object.entries(data).forEach(([category, exerciseNames], categoryId) => {
    exerciseNames.forEach((name, exerciseId) => {
      const lastTrained = '2023-10-01';
      exercises.push({
        id: `${categoryId}-${exerciseId}`,
        name,
        category,
        lastTrained,
        lastTrainedFormatted: formatDateForPrint(lastTrained),
        trainedToday: false,
        scheduledForToday: false,
      });
    });
  });
  return exercises;
}

export function trainExercise(exerciseId: string, exercises: Exercise[]) {
  const today = getToday();
  return exercises.map(exercise => 
    exercise.id === exerciseId ? { 
      ...exercise,
      lastTrained: today,
      lastTrainedFormatted: formatDateForPrint(today),
      trainedToday: true,
    } : exercise
  );

}

export function calculateSchedule(exercises: Exercise[]): Exercise[] {
  const todaysExercises: Exercise[] = [];
  const varietyExercises = [
    ...exercises.filter(exercise => exercise.category === 'neck'),
    ...exercises.filter(exercise => exercise.category === 'back'),
    ...exercises.filter(exercise => exercise.category === 'lower body'),
  ];
  // 5min or 10min core template
  const earliestExercise = getExerciseWithEarliestDate(exercises.filter(exercise => exercise.category === 'core'));
  if (!earliestExercise) return todaysExercises;
  if (earliestExercise.name.includes('5min')) {
    //5min core + chest + variety
    return [
      earliestExercise,
      getExerciseWithEarliestDate(exercises.filter(exercise => exercise.category === 'chest')),
      getExerciseWithEarliestDate(varietyExercises),
    ].filter(item => item !== undefined);
  } else {
    //10min core + variety + stretch
    return [
      earliestExercise,
      getExerciseWithEarliestDate(varietyExercises),
      getExerciseWithEarliestDate(exercises.filter(exercise => exercise.category === 'stretching')),
    ].filter(item => item !== undefined);
  }
}

function getExerciseWithEarliestDate(exercises: Exercise[]) {
  const earliestDate = getEarliestDate(exercises.map(exercise => exercise.lastTrained));
  return exercises.find(exercise => exercise.lastTrained === earliestDate);
}

export function initNewDay(exercises: Exercise[]) {
  const scheduledExercises = calculateSchedule(exercises);
  const a= exercises.map(exercise => ({
    ...exercise,
    trainedToday: false,
    scheduledForToday: scheduledExercises.indexOf(exercise) !== -1,
  })).sort((a, b) => a.lastTrained.localeCompare(b.lastTrained));
  return a;
}

