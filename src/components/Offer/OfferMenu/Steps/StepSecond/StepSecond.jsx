import { useState } from "react"
import classes from './StepSecond.module.css'
import { Icon2 } from "../../../Board/Icon2/Icon2"

export const StepSecond = () => {

      const [icons, setIcons] = useState([
            {name:'Продажа услуги', imageName:'icon1.png'},
            {name:'Продажа товара', imageName:'icon2.png'},
            {name:'Оба варианта', imageName:'icon3.png'},
        ]);

    return (
        <>
            <h5 className={classes.question}>2 из 3 вопросов</h5>
            
                <h3 className={classes.title_offer}>Какой у Вас вид деятельности?</h3>
            
                 <div className={classes.Icons}>
                    {icons.map((icon, index) => (
                    <Icon2 key={index} icon={icon}/>
                     ))}
                </div>
        </>
    )
}