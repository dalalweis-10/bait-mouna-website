import { useEffect, useRef } from 'react'
import { FiCheck, FiHeart } from 'react-icons/fi'
import './shipping-success.css'

export default function ShippingSuccessModal({
  onOrders,
  onContinue,
}) {
  const dialog = useRef(null)

  useEffect(() => {
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal()
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      dir="rtl"
      className="shipping-success-modal"
      aria-labelledby="shipping-success-title"
      onCancel={event => {
        event.preventDefault()
        onOrders()
      }}
    >
      <div className="shipping-success-content">
        <div className="shipping-jar-scene" aria-hidden="true">
          <div className="shipping-particles">
            <FiHeart />
            <FiHeart />
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
          </div>

          <div className="shipping-jar">
            <div className="shipping-jar-lid" />

            <div className="shipping-jar-body">
              <div className="shipping-jar-fill" />

              <div className="shipping-jar-label">
                <span>نملية</span>
                <FiCheck size={26} />
              </div>
            </div>
          </div>
        </div>

        <h2 id="shipping-success-title">
          تم تأكيد طلب الشحن بنجاح!
        </h2>

        <p>
          من إيدين جداتنا لأحبابكم، بكل محبة.
          تم استلام طلب الشحن الدولي.
        </p>

        <div className="shipping-success-actions">
          <button
            type="button"
            onClick={onOrders}
            className="shipping-success-primary"
            autoFocus
          >
            عرض طلباتي
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="shipping-success-secondary"
          >
            متابعة التسوق
          </button>
        </div>
      </div>
    </dialog>
  )
}