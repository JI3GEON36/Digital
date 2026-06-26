import { Icon } from "../../../Board/icon/Icon"
import { useState } from "react"
import classes from './StepFirst.module.css'

export const StepFirst = () => {

      const [icons, setIcons] = useState([
            {name:'Сделать сайт', imageName:'icon2.png'},
            {name:'Больше заявок', imageName:'icon1.png'},
            {name:'Обслуживание сайта', imageName:'icon3.png'},
            {name:'Настройка рекламы', imageName:'icon4.png'},
        ]);

    return (
        <>
            <h5 className={classes.question}>1 из 3 вопросов</h5>
            
                <h3 className={classes.title_offer}>Что Вы хотите получить?</h3>
            
                 <div className={classes.Icons}>
                    {icons.map((icon, index) => (
                    <Icon key={index} icon={icon}/>
                     ))}
                </div>
        </>
    )
}