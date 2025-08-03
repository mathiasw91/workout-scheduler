import { useEffect, useState } from 'react'
import { Exercise as ExerciseItem } from './components/exercise';
import { fetchExerciseList, initNewDay, trainExercise, type Exercise } from './models/exercise.model';
import { ConfirmModal } from './components/confirm-modal';
import { getToday } from './util/date.util';

function App() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [showConfirmForExercise, setShowConfirmForExercise] = useState<Exercise | undefined>(undefined);

  useEffect(() => {
    let newDay = false;
    try {
      //check if today is already initialized
      const lastInitialized = localStorage.getItem('lastInitialized');
      newDay = lastInitialized !== getToday();
    } catch {
      newDay = true;
    }
    try {
      //look if exercises are already present in local storage
      const lsString = localStorage.getItem('exercises');
      if (!lsString) throw new Error('No exercises found in local storage');
      const lsExercises: Exercise[] = JSON.parse(lsString);
      if (!lsExercises?.length) throw new Error('No exercises found in local storage');
      setExercises(newDay ? initNewDay(lsExercises): lsExercises);
      if (newDay) localStorage.setItem('lastInitialized', getToday());
    } catch {
      //if not, create them and store them
      fetchExerciseList('/exercises.json')
      .then(exersisesFromJson => {
        setExercises(newDay ? initNewDay(exersisesFromJson) : exersisesFromJson);
        if (newDay) localStorage.setItem('lastInitialized', getToday());
      })
      .catch(console.error);
    }
  }, []);

  useEffect(() => {
    if (!exercises.length) return;
    localStorage.setItem('exercises', JSON.stringify(exercises));
  }, [exercises]);

  const onConfirm = () => {
    if (!showConfirmForExercise) return;
    const newExercises = trainExercise(showConfirmForExercise.id, exercises);
    setExercises(newExercises);
    setShowConfirmForExercise(undefined);
  }

  return (
    <>
      <div className="grid grid-rows-[auto_1fr] gap-5 h-screen p-2">
        <div>
          <h1 className="text-violet-500 font-bold">todays exercises</h1>
          {exercises.filter(exercise => exercise.scheduledForToday).map((exercise, i) => (
            <ExerciseItem
              key={i}
              name={exercise.name}
              category={exercise.category}
              trainedToday={exercise.trainedToday}
              onClick={() => setShowConfirmForExercise(exercise)}
            /> 
          ))}
        </div>
        <div className="overflow-hidden grid grid-rows-[auto_1fr]">
          <h1 className="font-bold text-violet-500">all exercises</h1>
          <div className="overflow-y-auto">
            {exercises.map((exercise, i) => (
              <ExerciseItem
                key={i}
                name={exercise.name}
                category={exercise.category}
                lastTrained={exercise.lastTrainedFormatted}
                trainedToday={exercise.trainedToday}
                onClick={() => setShowConfirmForExercise(exercise)}
              /> 
            ))}
          </div>
        </div>
        {showConfirmForExercise && <ConfirmModal 
          exerciseName={showConfirmForExercise.name}
          onConfirm={onConfirm}  
          onCancel={() => setShowConfirmForExercise(undefined)}
        />}
      </div>
    </>
  )
}

export default App
