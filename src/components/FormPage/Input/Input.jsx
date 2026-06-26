import { CircleUserIcon } from "lucide-react"
import classes from './Input.module.css'

export const Input = ({data, register}) => {
    return (
        <div className={classes.input_container}>
            <img src={`${data.src}`} alt={`${data.alt}`} className={classes.logo}/>
            <input {...register(data.name)} type="text" className={classes.input} placeholder={`${data.placeholder}`}/>
        </div>
    )
}