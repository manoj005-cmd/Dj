import DeadlineTimer from '../DeadlineTimer';

export default function DeadlineTimerExample() {
  return (
    <div className="space-y-4 p-6 max-w-md mx-auto">
      <DeadlineTimer deadline="9:00 PM" isLocked={false} />
      <DeadlineTimer deadline="9:00 PM" isLocked={true} />
    </div>
  );
}
