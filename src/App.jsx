import Header from "./components/Header/Header";
import Container from "./components/Container/Container";
import BookOrder from "./components/BookOrder/BookOrder";
import CardsControlled from "./components/CardsControlled";
import CardsUncontrolled from "./components/CardsUncontrolled";


export default function App() {
  return (
    <>
        <Header />
        <Container />
        <BookOrder />
        <CardsControlled />
        <CardsUncontrolled />
    </>
  );
}