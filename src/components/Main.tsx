interface MainProps {
  city: string;
}

const Main = (props: MainProps) => {
  const { city } = props;

  return (
    <main className="main">
      <h1>Weather Dashboard</h1>
      {city && <p>{city}</p>}
    </main>
  );
};

export default Main;
