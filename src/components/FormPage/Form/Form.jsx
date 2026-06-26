import { useForm } from "react-hook-form"
import { Input } from "../Input/Input"
import classes from './Form.module.css'

export const Form = () => {

    const {register, handleSubmit} = useForm()

    const inputData = [
        {name: 'profile', src:'/svg/profile.svg',alt:'person_img', placeholder: 'Введите ваше имя'},
        {name: 'call', src:'/svg/call.svg', alt:'call_img', placeholder: '+7 (_ _ _) _ _ _ - _ _ - _ _'},
    ]

    const onSubmit = (data) => {
        console.log(data)
    }

    return (
                    <form onSubmit={handleSubmit(onSubmit)} className={classes.form}>
                        <div className={classes.form_container}>
                            <h1 className={classes.form_title}>Заполните форму</h1>

                            <h3 className={classes.sub_title}>и моментально получите КП <br/> на разработку Вашего сайта</h3>

                            <div className={classes.inputs}>
                                {inputData.map((data, index) => (
                                    <Input 
                                    key={index}
                                    register={register}
                                    data={data}/>
                                ))}
                            </div>

                            <button type="submit" className={classes.form_btn}>Отправить</button>

                            <div className={classes.check}>
                                <input type="checkbox" className={classes.checkbox} {...register('agree')}/>
                                <span className={classes.check_title}>Нажимая, соглашаюсь на обработку персональных данных</span>
                            </div>
                        </div>
                     </form>
    )
}