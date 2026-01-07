import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money";

export function DeliveryOptions({ deliveryOp, cartItem, loadCart }) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOp.map((deliveryOp) => {
        let priceString = "FREE Shipping";
        if (deliveryOp.priceCents > 0) {
          priceString = `${formatMoney(deliveryOp.priceCents)} - Shipping`;
        }
        const updateDeliveryOptions = async () => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deliveryOp.id,
          });
          await loadCart();
        };
        return (
          <div
            key={deliveryOp.id}
            className="delivery-option"
            onClick={updateDeliveryOptions}
          >
            <input
              type="radio"
              checked={deliveryOp.id === cartItem.deliveryOptionId}
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOp.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM, D"
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
