type ExerciseProps = {
  name: string;
  category: string;
  lastTrained?: string;
  trainedToday?: boolean;
  onClick: () => void;
};

export function Exercise({ name, category, lastTrained, trainedToday, onClick }: ExerciseProps) {
  const transparent = trainedToday ? 'opacity-50' : '';
  return (
    <div className={`mb-1 px-1 py-0.5 bg-violet-50 ${transparent} border-1 border-violet-50 rounded`} onClick={() => onClick()}>
      <div>{name}</div>
      <div className="flex justify-between">
        <div className="rounded-4xl bg-violet-300 px-2">{category}</div>
        {lastTrained && <div>Last trained: {lastTrained}</div>}
      </div>
    </div>
  );
}