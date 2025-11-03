import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header
      userName="Rajesh Kumar"
      notificationCount={3}
      onLogout={() => console.log('Logout clicked')}
      onNotificationClick={() => console.log('Notifications clicked')}
    />
  );
}
