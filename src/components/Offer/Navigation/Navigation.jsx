import classes from './Navigation.module.css'

export const Navigation = ({currentStep}) => {

    return (
          <nav>
            <ul className={classes.nav}>
               {Array.from({length:3}).map((_, index) => (
                <li key={index} className={`${classes.nav_link} ${index <= currentStep ? classes.active : ''}`} onClick={() => console.log(currentStep)}></li>
               ))}
            </ul>
            </nav>
    )
}