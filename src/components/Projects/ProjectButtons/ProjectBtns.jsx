import classes from './ProjectBtns.module.css'
import { useState } from 'react'

export const ProjectBtns = () => {

    const [step, setStep] = useState(0)

    const datas = [
        {title: 'Лендинг'},
        {title: 'Многостраничный сайт'},
        {title: 'Интернет-магазин'},
    ]

    return (
        <div className={classes.btns}>
            <h1 className={classes.title}>Проекты: </h1>

            <div className={classes.btns_container}>
                {datas.map((data, index) => (
                    <button onClick={() => setStep(index)} key={index} className={`${classes.btn} ${index === step ? classes.active : ''}`}>{data.title}</button>
                ))}
            </div>
        </div>
    )
}