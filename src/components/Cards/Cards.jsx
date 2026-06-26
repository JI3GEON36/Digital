import { useState } from "react"
import { Card } from "./Card/Card"
import classes from './Cards.module.css'

export const Cards = () => {

    const [cards, setCards] = useState([
        {title:'Лендинг', imageName:'landing1.png', oldPrice:'45 000', price:'35 000'},
        {title:'Многостраничный', imageName:'landing2.png', oldPrice:'60 000', price:'45 000'},
        {title:'Интернет-магазин', imageName:'landing3.png', oldPrice:'65 000', price:'49 000'},
    ])

    return (
        <section className="Cards">
            <div className={classes.container}>
                <h1 className={classes.title}>Какой тип сайта Вам нужен?</h1>

                <div className={classes.cardContainer}>
                    {cards.map((card, index) => (
                        <Card key={index} card={card}/>
                    ))}
                </div>
            </div>
        </section>
    )
}