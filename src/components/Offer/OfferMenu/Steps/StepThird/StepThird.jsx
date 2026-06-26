import { Icon3 } from "../../../Board/Icon3/Icon3"
import classes from './StepThird.module.css'
import { useState } from "react";

export const StepThird = () => {
    const [icons, setIcons] = useState([
                {name:'Сделать лендинг на готовом решении', imageName:'Icon1.png'},
                {name:'Разработать уникальный дизайн лендинга', imageName:'Icon2.png'},
            ]);

    return (
        <>
            <h5 className={classes.question}>3 из 3 вопросов</h5>
                        
            <h3 className={classes.title_offer}>Как будем делать сайт?</h3>
                        
                <div className={classes.Icons}>
                {icons.map((icon, index) => (
                <Icon3 key={index} icon={icon}/>
                ))}
            </div>
        </>
    )
}