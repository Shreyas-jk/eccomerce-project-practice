import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";
export function DeliveryOptions({ deliveryOp, cartItem }) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOp.map((deliveryOp) => {
        let priceString = "FREE Shipping";
        if (deliveryOp.priceCents > 0) {
          priceString = `${formatMoney(deliveryOp.priceCents)} - Shipping`;
        }
        return (
          <div key={deliveryOp.id} className="delivery-option">
            <input
              type="radio"
              readOnly={deliveryOp.id === cartItem.deliveryOptionId}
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
