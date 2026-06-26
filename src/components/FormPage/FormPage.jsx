import { Input } from "./Input/Input"
import classes from './FormPage.module.css'
import { Form } from "./Form/Form"

export const FormPage = () => {
    return (
        <div className={classes.FormPage}>
            <div className={classes.container}>
                <h1 className={classes.title}>Вам <span className={classes.title_accent}> нужен современный красивый сайт</span>,<br/>который будет приносить клиентов?</h1>

                <div className={classes.Form_container}>
                    <Form />

                    <img src="./book_Form.png" alt="" className={classes.img}/>
                </div>
            </div>
        </div>
    )
}