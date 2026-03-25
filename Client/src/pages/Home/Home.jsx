import Button from "../../components/Button/Button";
function Home() {
  return (
    <main className="flex justify-center items-center min-h-screen">
      <div className="space-x-4">
        <Button text="Login" to="/login" />
        <Button text="SignUp" to="/signup" />
      </div>
    </main>
  );
}

export default Home;
