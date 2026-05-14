import { formateDate } from "../../utils/formateDate"
import { Link } from "react-router-dom";

const Appointments = ({ appointments }) => {

    return (
        <table className="w-full text-left text-sm text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-200">
                <tr>
                    <th className="px-6 py-3">name</th>
                    <th className="px-6 py-3">gender</th>
                    <th className="px-6 py-3">payment</th>
                    <th className="px-6 py-3">price</th>
                    <th className="px-6 py-3">booked on</th>
                    <th className="px-6 py-3">medical Record</th>
                </tr>
            </thead>
            <tbody>
                {appointments?.map(item => {
                    if (!item.user) return null;
                    return (
                        <tr key={item._id}>
                            <th className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap">
                                <img
                                    src={item.user?.photo || "/default-avatar.png"}
                                    className="w-10 h-10 rounded-full"
                                    alt=""/>

                                <div className="pl-3">
                                    <div className="text-base font-semibold">
                                        {item.user?.name || "Unknown"}
                                    </div>

                                    <div className="text-normal text-gray-500">
                                        {item.user?.email || "No Email"}
                                    </div>
                                </div>
                            </th>

                            <td className="px-6 py-4">
                                {item.user?.gender || "N/A"}
                            </td>

                            <td className="px-6 py-4">
                                {item.isPaid ? (
                                    <div className="flex items-center">
                                        <div className="h-3 w-3 rounded-full bg-green-500 mr-3"></div>
                                        Paid
                                    </div>
                                ) : (
                                    <div className="flex items-center">
                                        <div className="h-3 w-3 rounded-full bg-red-500 mr-3"></div>
                                        UnPaid
                                    </div>
                                )}
                            </td>

                            <td className="px-6 py-4">
                                {item.ticketPrice}
                            </td>

                            <td className="px-6 py-4">
                                {formateDate(item.createdAt)}
                            </td>

                            <td className="px-6 py-4">
                                <Link to={`/add-record/${item.user._id}`}>
                                    <button className="bg-primaryColor hover:bg-blue-700 transition-all duration-300 text-white text-sm px-4 py-2 rounded-lg shadow-sm">
                                        Add Record
                                    </button>
                                </Link>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    )
}

export default Appointments