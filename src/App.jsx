import React, { useState } from "react";
import Login from "./auth/Login";



// import EmptyBooking from "./bookings/EmptyBooking";
// import BookAppointment from "./bookings/BookAppointment";
// import MyBookings from "./bookings/MyBookings";

const App = () => {
  // const [page, setPage] = useState("empty");
  // const [bookings, setBookings] = useState([]);


  // const handleAddBooking = (data) => {
  //   setBookings([...bookings, data]);
  //   setPage("myBookings");
  // };

  return (
    <>
    <Login/>
      {/* {page === "empty" && (
        <EmptyBooking  setPage={setPage}/>
        
      )}

      {page === "book" && (
        <BookAppointment setPage={setPage} onAddBooking={handleAddBooking} />
      )}

      {page === "myBookings" && (
        <MyBookings bookings={bookings} setPage={setPage} />

      )} */}
    </>
  );
};

export default App;