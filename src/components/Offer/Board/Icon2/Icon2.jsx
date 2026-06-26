import classes from './Icon2.module.css'

export const Icon2 = ({icon}) => {
    return (
        <div className={classes.Icon}>
            <div className={classes.container}>
                <img src={`./Icons/Icons2/${icon.imageName}`} alt="icon" className={classes.icon_img}/>

                <div className={classes.title}>{icon.name}</div>
            </div>
        </div>
    )
}