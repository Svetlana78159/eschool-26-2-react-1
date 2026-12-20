import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";
import Card from "../Card";


const UserNames = ["Anna", "Boris", "Darya", "Miron", "Ilyas", "Denis"];

function getRandomName(exclude) {
  const users = UserNames.filter((n) => n !== exclude);
  return users[Math.floor(Math.random() * users.length)];
}

export default function Container() {
  const [name, setName] = useState(() => getRandomName());
  const [hasChanged, setHasChanged] = useState(false);

  const handlerNameChange = () => {
    setName(getRandomName(name));
    setHasChanged(true);
  };

  return (
    <div className="container">
      <Greeting name={name} hasChanged={hasChanged} />
      <NameChangeButton onNameChange={handlerNameChange} />

      <div className="grid">
        <Card 
           title = "Книга 1"
           backgroundColor = "#ffeb3b"
           description = "Роман">
           <p>Обязательная для прочтения</p>
        </Card>
        <Card 
          title="Книга 2"
          backgroundColor = "#d04358">
          <h3>Книга о Тюмени</h3>
        </Card>
        <Card 
          title="Книга 3" 
          backgroundColor="#FFB6C1"
          description="Нет в наличии"         >
          <h6>Уведомить о поступлении</h6>
        </Card>
        <Card 
          title="Книга 4"
          backgroundColor="#b6ffdd"
          description="Заметки путешественника">
          <button>Купить</button>
        </Card>
        <Card 
           title="Книга 5" 
           backgroundColor="#f5b6ff"
           description="История">
          <small>Школьный курс</small>
        </Card>
        <Card 
           title="Книга 6"
           backgroundColor="#fff5b6"
        />
      </div>
    </div>
  );
}