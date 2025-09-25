//import styles from './Goods.module.css'

const Hero = () => {
    return (
        <>
            <section className="hero">
                <div className="container hero__container">
                    <h2 className="hero__title">Выбери свой
                        <span className="text-red">освежающий</span> фреш
                    </h2>

                    <div className="hero__cups">
                        <div className="hero__cup hero__cup_pink">
                            <img className="hero__img" src="/src/assets/img/pink.png"
                                alt="Стакан с розовым коктейлем" />
                        </div>

                        <div className="hero__cup hero__cup_orange">
                            <img className="hero__img" src="/src/assets/img/green.png"
                                alt="Стакан с зеленым коктейлем" />
                        </div>

                        <div className="hero__cup hero__cup_green">
                            <img className="hero__img" src="/src/assets/img/orange.png"
                                alt="Стакан с оранжевым коктейлем" />
                        </div>
                    </div>


                    <div className="decor">
                        <div className="decor__img decor__img_01"></div>
                        <div className="decor__img decor__img_02"></div>
                        <div className="decor__img decor__img_03"></div>
                        <div className="decor__img decor__img_04"></div>
                        <div className="decor__img decor__img_05"></div>
                        <div className="decor__img decor__img_06"></div>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Hero;