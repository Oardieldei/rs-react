import Button from './Button';

interface ErrerProps {
  resetPage: () => void;
}

const ErrorScreen = (props: ErrerProps) => {
  const { resetPage } = props;

  return (
    <>
      <p>Запланированная ошибка!</p>
      <Button onClick={() => resetPage()}>Пофиксить</Button>
    </>
  );
};

export default ErrorScreen;
