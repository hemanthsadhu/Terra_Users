import React, { useState } from "react";
import EmptyBooking from "./bookings/EmptyBooking";
import BookAppointment from "./bookings/BookAppointment";
import MyBookings from "./bookings/MyBookings";


function App() {
  const [page, setPage] = useState("empty"); 
  const [bookings, setBookings] = useState([]);

  const handleAddBooking = (data) => {
    setBookings([...bookings, data]);
    setPage("myBookings"); 
  };

 
  const handleBookAgain = (item) => {
    setPage("book");
  };

  return (
    <div>
      {page === "empty" && <EmptyBooking setPage={setPage}/>}
      {page === "book" && (
        <BookAppointment  setPage={setPage} onAddBooking={handleAddBooking}/>
      )}
      {page === "myBookings" && (
        <MyBookings  bookings={bookings}
        setPage={setPage}
        onBookAgain={handleBookAgain}/>
      )}
      {page === "home" && <h1 className="text-center mt-20 text-3xl">Home Page</h1>}
    </div>
  );
}

export default App;
