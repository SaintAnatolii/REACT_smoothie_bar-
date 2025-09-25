//import styles from './Good.module.css'

import { observer } from "mobx-react-lite";
import { modalAddStore } from "./../stores/modalAddStore"


const Good = observer(({ item }) => {

    const { openAddModal } = modalAddStore;

    const handeAddModalOpen = (item) => {
        openAddModal(item)
    }

    return (
        <>
            <li className="goods_item">

                <article className="cocktail">
                    <img
                        className="cocktail__img"
                        src={item.image}
                        alt="Коктейл Карамельный банан"
                    />

                    <div className="cocktail__content">
                        <div className="cocktail__text">
                            <h3 className="cocktail__title">{item.title}</h3>
                            <p className="cocktail__price text-red">{item.price}₽</p>
                            <p className="cocktail__size">{item.size} мл</p>
                        </div>

                        <button className="btn cocktail__btn cocktail__btn_add" onClick={() => handeAddModalOpen(item)}>Добавить</button>
                    </div>
                </article>
            </li>
        </>
    )
})

export default Good;