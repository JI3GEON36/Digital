import { Dot, Heart, Menu, Search } from 'lucide-react'
import classes from './Header.module.css'

export default function Header ()  {
    return (
        <header className={classes.header}>
            <div className={classes.container}>
            <div className={classes.header_holder_left}>
              <Menu className={classes.burger_menu}/>
              <span className={classes.menu}>Меню</span>

              <Heart className={classes.favorite_icon} width={24} height={24}/>
              <Search className={classes.search_icon} width={24} height={24}/>
            </div>

            <div className={classes.logo}>
              <img className={classes.logo_image} src="./logo.png" alt="LogoImg"/>
              <h1 className={classes.title}>RANSS</h1>
            </div>

            <div className={classes.header_holder_right}>
              <span className={classes.number}>+7(495) 127 89 90</span>
              <button className={classes.callButton}>
                <Dot color='white'/>
                Сейчас работаем
              </button>
            </div>
        </div>

        <hr className={classes.hr}/>
      </header>
    )
}