import classes from './Example.module.css'

export const Example = ({imageName}) => {
    return (
        <div className={classes.example}>
            <img className={classes.img} src={`${imageName}`} alt="imageCard" />
        </div>
    )
}