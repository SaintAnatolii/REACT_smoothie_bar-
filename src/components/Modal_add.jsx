import { observer } from "mobx-react-lite";
import { useState, useEffect } from "react";
import { modalAddStore } from '../stores/modalAddStore';
import { cartStorage } from '../stores/CartStorage'

const Modal_add = observer(({ data }) => {

    const { closeAddModal } = modalAddStore;
    const { add } = cartStorage;

    // Состояние для формы
    const [formData, setFormData] = useState({
        toppings: [], // массив выбранных топпингов
        cup: "Пластиковый" // выбранный стакан
    });

    // Состояние для итоговой цены
    const [totalPrice, setTotalPrice] = useState(data.price);

    // Обновляем итоговую цену при изменении выбранных опций
    useEffect(() => {
        calculateTotalPrice();
    }, [formData.toppings, formData.cup, data.price]);

    const calculateTotalPrice = () => {
        let price = data.price;

        // Добавляем стоимость топпингов
        formData.toppings.forEach(topping => {
            if (topping === "Мята") price += 50;
            if (topping === "Лед") price += 10;
        });

        // Добавляем стоимость стакана
        if (formData.cup === "Биоразлагаемый") price += 20;

        setTotalPrice(price);
    };

    const handleAddModalClose = (e) => {
        const target = e.target
        if (target.classList.contains('modal')) {
            closeAddModal()
        }
    }

    // Обработчик изменения чекбоксов топпингов
    const handleToppingChange = (e) => {
        const { value, checked } = e.target;

        setFormData(prev => {
            if (checked) {
                // Добавляем топпинг
                return { ...prev, toppings: [...prev.toppings, value] };
            } else {
                // Удаляем топпинг
                return { ...prev, toppings: prev.toppings.filter(item => item !== value) };
            }
        });
    };

    // Обработчик изменения радиокнопок стакана
    const handleCupChange = (e) => {
        setFormData(prev => ({ ...prev, cup: e.target.value }));
    };

    const handlerCartAdd = () => {
        // Создаем объект для корзины
        const cartItem = {
            "title": data.title,
            "topping": formData.toppings,
            "cup": formData.cup,
            "price": totalPrice,
            "size": data.size,
            "image": data.image
        };

        add(cartItem);
        console.log('Добавил:', cartItem);
        closeAddModal();
    }

    return (
        <>
            <div className="modal modal_add" onClick={handleAddModalClose}>
                <div className="modal__main modal__main_make">
                    <div className="make">
                        <h3 className="make__title">{data.title}</h3>

                        <form className="make__form make__form_add">
                            <input className="make__input-title" type="hidden" name="title" />
                            <div className="make__wrap-add">
                                <fieldset className="make__fieldset make__fieldset_topping">
                                    <legend className="make__legend">Дополнительно:</legend>
                                    <label className="make__label checkbox">
                                        <input
                                            className="checkbox__input"
                                            type="checkbox"
                                            name="topping"
                                            value="Мята"
                                            checked={formData.toppings.includes("Мята")}
                                            onChange={handleToppingChange}
                                        />
                                        Мята
                                        <span className="make__upsale">(+50 ₽)</span>
                                    </label>

                                    <label className="make__label checkbox">
                                        <input
                                            className="checkbox__input"
                                            type="checkbox"
                                            name="topping"
                                            value="Лед"
                                            checked={formData.toppings.includes("Лед")}
                                            onChange={handleToppingChange}
                                        />
                                        Лед
                                        <span className="make__upsale">(+10 ₽)</span>
                                    </label>
                                </fieldset>

                                <fieldset className="make__fieldset make__fieldset_cup">
                                    <legend className="make__legend">Стакан:</legend>
                                    <label className="make__label radio">
                                        <input
                                            className="radio__input"
                                            type="radio"
                                            name="cup"
                                            value="Биоразлагаемый"
                                            checked={formData.cup === "Биоразлагаемый"}
                                            onChange={handleCupChange}
                                        />
                                        Биоразлагаемый
                                        <span className="make__upsale">(+20 ₽)</span>
                                    </label>

                                    <label className="make__label radio">
                                        <input
                                            className="radio__input"
                                            type="radio"
                                            name="cup"
                                            value="Пластиковый"
                                            checked={formData.cup === "Пластиковый"}
                                            onChange={handleCupChange}
                                        />
                                        Пластиковый
                                        <span className="make__upsale">(+0 ₽)</span>
                                    </label>
                                </fieldset>
                            </div>

                            <div className="make__footer">
                                <button className="btn make__add-btn" type="button" onClick={handlerCartAdd}>
                                    Добавить
                                </button>

                                <div className="make__total">
                                    <input className="make__input-start-price" type="hidden" />
                                    <p className="make__total-price text-red">{totalPrice}₽</p>
                                    <input className="make__input-price" type="hidden" name="price" />
                                    <p className="make__total-size">{data.size}мл</p>
                                    <input className="make__input-size" type="hidden" name="size" />
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
})

export default Modal_add;