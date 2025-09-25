// Goods.jsx
import { observer } from 'mobx-react-lite';
import Good from './Good';
import { data } from './../db.js';
import { modalStore } from '../stores/modalStore'; // импортируем хранилище


const Goods = observer(() => {

    return (
        <>
            <section className="goods" id="goods">
                <div className="container">
                    <h2 className="goods__title">Меню</h2>

                    <ul className="goods__list">
                        <li className="goods__item">
                            <article className="cocktail">
                                <img className="cocktail__img" src="/src/assets/img/make-your-own.jpg"
                                    alt="Коктейль собери сам" />

                                <div className="cocktail__content">
                                    <div className="cocktail__text">
                                        <h3 className="cocktail__title">Собери сам</h3>
                                        <p className="cocktail__price text-red">260₽</p>
                                        <p className="cocktail__size">300мл</p>
                                    </div>

                                    <button
                                        className="btn cocktail__btn cocktail__btn_make"
                                        onClick={modalStore.openModal}
                                    >
                                        Добавить
                                    </button>
                                </div>
                            </article>
                        </li>

                        {data.cocktails_list.map(item =>
                            <Good key={item.id} item={item} />
                        )}
                    </ul>
                </div>
            </section>


        </>
    )
});

export default Goods;