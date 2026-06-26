import classes from './Board.module.css'
import { useState } from "react"
import { Navigation } from "../Navigation/Navigation"
import { StepFirst } from "../OfferMenu/Steps/StepFirst/StepFirst"
import { StepSecond } from '../OfferMenu/Steps/StepSecond/StepSecond'
import { ChevronRight } from 'lucide-react'
import { StepThird } from '../OfferMenu/Steps/StepThird/StepThird'
export const Board = () => {

    const [step, setStep] = useState(0)

    const steps = [
        <StepFirst />,
        <StepSecond />,
        <StepThird />
    ]

    function NextPage() {
        if(step < steps.length - 1) {
            setStep(step + 1);
        }
        else {
           setStep(0)
        }
    }

    return (
        <div className={classes.Board}>
            <div className={classes.container}>
                <div className={classes.data_container}>
                  
                  <Navigation currentStep={step}/>

                  <div key={step} className={`${classes.stepWrapper} ${step !== 0 ? classes.slideLeft : classes.slideRight}`}>
                    {steps[step]}
                  </div>

                    <button onClick={NextPage} className={classes.next_btn}>Далее <ChevronRight color="white"/> </button>
                </div>

                <div className={classes.offer_container}>
                    <div className={classes.offer_card}>
                        <img src="./Persona.png" className={classes.offer_personal}/>

                        <div className={classes.modal_desc}>
                            <h2 className={classes.modal_desc_title}>Помогу для Вас найти <br /> лучшее решение</h2>

                            <div className={classes.modal_desc_buttons}>
                                <button className={classes.bonus_btn}>Бонус</button>

                                <img src="./telephone_icon.png" alt="phone_icon"/>
                            </div>

                        <p className={classes.modal_desc_p}>Интеграция Вашего сайта <br />
                        с whatsapp, инстраграм, СРМ,<br />
                        телефония - стоимостью 28 000 руб.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}