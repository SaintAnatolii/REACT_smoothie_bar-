//import styles from './CartItem.module.css'

import { observer } from "mobx-react-lite";

const CartItem = observer(({ data, rem_el }) => {

    const { idls, title, image, size, price, cup, ingredients, topping } = data;



    return (
        <>
            <li className="order__item">
                <img className="order__img" src={image} alt={"Коктейль: " + title} />

                <div className="order__info">
                    <h3 className="order__name">{title}</h3>

                    <ul className="order__topping-list">
                        <li className="order__topping-item">Объем: {size} мл</li>
                        <li className="order__topping-item">Стаканчик: {cup}</li>
                        {ingredients ?
                            <li className="order__topping-item">Ингридиенты: {ingredients.join(' ')}</li> : null
                        }
                        <li className="order__topping-item">Топпинги: {topping.join(', ')}</li>

                    </ul>
                </div>

                <button className="order__item-delete" data-idls={idls} aria-label="Удалить коктейль из корзины" onClick={() => rem_el(idls)}></button>

                <p className="order__item-price">{price}&nbsp;₽</p>
            </li>
        </>
    )
})

export default CartItem;