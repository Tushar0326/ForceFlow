import Header from "./layout/Header";
import Container from "./layout/Container";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <>
      <Header />
      <Container>
        <Dashboard />
      </Container>
    </>
  );
}
