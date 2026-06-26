import classes from './Main.module.css'

export const MainPage = () => {
    return (
        <main className={classes.main}>
            <div className={classes.container}>
                <section className={classes.section_titles}>
                    <h1 className={classes.title}><span className={classes.titleColor}>Создание и продвижение</span> <br /> сайтов в Москве</h1>

                    <h3 className={classes.subTitle}>Закройте вопрос с клиентами раз и навсегда</h3>

                    <p className={classes.desc}>
                        <img src="./thunder.png" />
                        <span className={classes.descArea}>Делаем <span className={classes.titleColor}>красивые и современные сайты</span> 
                        <br /> для  привличение клиентов в ваш бизнес</span>
                    </p>

                    <button className={classes.sendButton}>Оставить заявку <br /> и получить КП</button>
                    
                    <img className={classes.bookImageBtn} src="./book_title_main.png"/>
                </section>

                <section className="section_content">
                    <img src="./MainBook.png" alt="" />

                    <img className={classes.money} src='./MoneyImg.png' alt='money'/>
                    <img className={classes.phone} src='./PhoneImg.png' alt='money'/>
                </section>
            </div>
        </main>
    )
}