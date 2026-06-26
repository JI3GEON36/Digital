import classes from './Icon3.module.css'

export const Icon3 = ({icon}) => {
    return (
        <div className={classes.Icon}>
            <div className={classes.container}>
                <img src={`./Icons/Icons3/${icon.imageName}`} alt="icon" className={classes.icon_img}/>

                <div className={classes.title}>{icon.name}</div>
            </div>
        </div>
    )
}