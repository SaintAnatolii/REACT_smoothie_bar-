import { observer } from 'mobx-react-lite';
import { modalCartStore } from '../stores/modalCartStore';
import CartItem from './CartItem';
import { useEffect, useState } from 'react';
import { cartStorage } from './../stores/CartStorage'

const Model_order = observer(() => {

    const { closeCart, isOpen } = modalCartStore;

    const [cart, setCart] = useState([])
    const [totalPrice, setTotalPrice] = useState(0)

    const hendleCloseCart = (e) => {
        if (e.target.classList.contains("modal")) {
            closeCart()
        }
    }

    // Функция для обновления корзины
    const updateCart = () => {
        const cartItems = cartStorage.get()
        setCart(cartItems)
        setTotalPrice(calcTotalPrice(cartItems))
    }

    const handlerDeleteCartItem = (item_id) => {
        cartStorage.remove(item_id)
        updateCart() // Обновляем корзину после удаления
    }

    const calcTotalPrice = (cartItems) => {
        let total = 0
        cartItems.forEach((item) => {
            total += Number(item.price) || 0
        })
        console.log('Total price:', total);
        return total
    }

    useEffect(() => {
        updateCart() // Используем единую функцию для обновления
    }, [isOpen])

    return (
        <>
            <div className="modal modal_order" onClick={hendleCloseCart}>
                <div className="modal__main modal__main_order">
                    <div className="order">
                        <h2 className="order__title">Корзина<sup
                            className="text-red order__count">({cart.length})</sup>
                        </h2>

                        <ul className="order__list">
                            {cart.length === 0 ? <h2>Вы еще не добавили коктейли</h2> :
                                cart.map(item =>
                                    <CartItem key={item.idls} data={item} rem_el={handlerDeleteCartItem} />
                                )
                            }
                        </ul>

                        <div className="order__price">
                            <p className="order__price-title">Итого:</p>
                            <p className="order__total-price text-red">{totalPrice} ₽</p>
                        </div>

                        <form className="order__form">
                            <label className="order__label">
                                <input className="order__input" type="text" required name="name"
                                    placeholder="Ваше имя" />
                            </label>

                            <label className="order__label">
                                <input className="order__input" type="text" required name="phone"
                                    placeholder="Телефон" />
                            </label>

                            <button className="order__submit btn">Заказать</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
})

export default Model_order;