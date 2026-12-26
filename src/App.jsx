import Header from "./components/Header/Header";
import Container from "./components/Container/Container";
import BookOrder from "./components/BookOrder/BookOrder";
import CardsControlled from "./components/CardsControlled";
import CardsUncontrolled from "./components/CardsUncontrolled";
import Timer from './components/Timer.jsx';
import Quotes from './components/Quotes.jsx';

export default function App() {
  return (
    <>
        <Header />
        <Container />
        <BookOrder />
        <CardsControlled />
        <CardsUncontrolled />
        <Timer />
        <Quotes />
    </>
  );
}