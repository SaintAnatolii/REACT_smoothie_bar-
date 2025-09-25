//import styles from './Footer.module.css'

const Footer = () => {
    return (
        <>
            <footer className="footer">
                <div className="container footer__container">
                    <img className="footer__logo" src="/src/assets/img/logo.svg" alt="Логотип Freshy Bar" />

                    <p className="footer__copyright">© Freshy Bar, 2023</p>

                    <ul className="footer__developer">
                        <li className="footer__developer-item"> Designer:
                            <a className="footer__developer-link"
                                href="https://t.me/Mrshmallowww">Anastasia Ilina</a>
                        </li>
                        <li className="footer__developer-item">Developer:
                            <a className="footer__developer-link"
                                href="https://t.me/methed_bot">Methed</a>
                        </li>
                    </ul>
                </div>
            </footer>
        </>
    )
}

export default Footer;