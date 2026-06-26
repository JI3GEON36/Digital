import classes from './Card.module.css';

export const Card = ({card}) => {
    return (
       <section className={classes.card}>
            <div className="card_container">
                <h1 className={classes.title}>{card.title}</h1>
                <hr className={classes.hr}/>

                <img src={`./${card.imageName}`} alt="image" className={classes.image}/>

                <hr className={classes.hr}/>

                <div className={classes.priceContainer}>
                    <span className={classes.oldPrice}>{card.oldPrice} руб</span>
                    <span className={classes.price}>от {card.price} руб</span>
                </div>

                <button className={classes.cardButton}>Подробнее</button>

            </div>
       </section>
    )
}