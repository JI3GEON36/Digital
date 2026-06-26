import { Board } from "./Board/Board"
import classes from './OfferPage.module.css'

export const OfferPage = () => {
    return (
        <div className={classes.main_offer_page}>
            <div className={classes.container}>
                <div className={classes.titles}>
                    <h1 className={classes.mainTitle}>Узнайте стоимость разработки<br />Вашего сайта</h1>
                    <h3 className={classes.subTitle}>Ответьте на несколько простых вопросов</h3>
                </div>

                <div className="Board">
                    <Board />
                </div>
            </div>
        </div>
    )
}