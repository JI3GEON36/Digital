import { useState } from "react"
import { Example } from "./SiteExample/Example"
import classes from './SitesExample.module.css'
export const SitesExample = () => {

    const [count, setCount] = useState(6)

        const images = [
            './Examples/Строй-материалы 1.jpg',
            './Examples/Игровое-оборудование 1.jpg',
            './Examples/Сантехника 2.jpg',
            './Examples/Мебель 2.jpg',
            './Examples/Раковины 1.jpg',
            './Examples/Ремонт-тракторов 1.jpg',
            './Examples/Столешницы 2.jpg',
            './Examples/электрик 1.jpg',
            './Examples/гравировка 1.jpg',
            './Examples/магазин-оборуд 1.jpg',
            './Examples/дом 1.jpg',
            './Examples/изоляция 1.jpg',
        ]

        const limitImages = images.slice(0, count);

        function limitedShow() {
            if(count >= images.length) {
                setCount(6)
            } else {
                setCount(prev => prev + 3)
            }
        }

    return (
        <div className={classes.examples}>
           {limitImages.map((image, index) => (
             <Example key={index} imageName={image}/>
           ))}

           <button onClick={limitedShow} className={classes.button}>Загрузить ещё</button>
        </div>
    )
}