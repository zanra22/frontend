import Footer from "./components/Footer";
import Header from "./components/Header";
import HomeScreen from "./screens/HomeScreen";
import logo from "./logo.svg";
import { Container } from "react-bootstrap";

function App() {
  return (
    <div className="my-3">
      <Header />
      <Container>
        <HomeScreen />
      </Container>
      <Footer />
    </div>
  );
}

export default App;
