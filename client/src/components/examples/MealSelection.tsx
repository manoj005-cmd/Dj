import MealSelection from '../MealSelection';

export default function MealSelectionExample() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <MealSelection
        date={tomorrow.toLocaleDateString('en-IN', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
        onSelectionChange={(selections) => console.log('Selections changed:', selections)}
      />
    </div>
  );
}
