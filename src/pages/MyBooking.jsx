import { Link } from "react-router-dom";
import { useCar } from "../context/CarContext";

function MyBookings() {
    const { bookings, cancelBooking } = useCar();

    return (
        <div className="page">

            <h1>My Bookings</h1>
            <p>Manage your car rental bookings.</p>

            {bookings.length === 0 ? (
                <div>
                    <h2>No bookings yet</h2>
                    <p>Explore our cars and book your favourite car.</p>

                    <Link to="/cars">
                        Explore Cars
                    </Link>
                </div>
            ) : (
                <div className="booking-list">

                    {bookings.map((booking) => (
                        <div
                            className="booking-card"
                            key={booking.bookingId}
                        >
                            <img
                                src={booking.image}
                                alt={booking.carName}
                            />

                            <div>
                                <h2>{booking.carName}</h2>

                                <p>
                                    Pickup: {booking.pickupDate}
                                </p>

                                <p>
                                    Return: {booking.returnDate}
                                </p>

                                <p>
                                    Total days: {booking.totalDays}
                                </p>

                                <h3>
                                    Total: ₹{booking.totalPrice}
                                </h3>

                                <p>
                                    Status: {booking.status}
                                </p>

                                {booking.status === "confirmed" && (
                                    <button
                                        onClick={() =>
                                            cancelBooking(booking.bookingId)
                                        }
                                    >
                                        Cancel Booking
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MyBookings;