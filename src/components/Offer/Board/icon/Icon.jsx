import classes from './Icon.module.css'

export const Icon = ({icon}) => {
    return (
        <div className={classes.Icon}>
            <div className={classes.container}>
                <img src={`./Icons/${icon.imageName}`} alt="icon" className={classes.icon_img}/>

                <div className={classes.title}>{icon.name}</div>
            </div>
        </div>
    )
}