import { Link } from "react-router-dom";
import successPayment from "./../../assets/images/success-payment.png";

const CheckoutSuccess = () => {
  return (
    <div className="mt-6 mb-6 flex items-center justify-center">
      <div className="p-6">

        <div className="flex items-center gap-6">
          <img src={successPayment}alt="payment success"className="w-28 h-28 object-contain"/>
          <div>
            <h3 className="md:text-2xl text-base font-semibold">Payment Done!</h3>
            <p className="mt-2 text-textColor">Have a great day!</p>
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <Link to="/home"className="px-6 bg-primaryColor text-white font-semibold py-3 rounded-lg">Go Back To Home</Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccess;