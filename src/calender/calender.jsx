import React, { forwardRef } from "react";
import TextField from "@mui/material/TextField";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt } from "react-icons/fa";
import "./datePickerField.scss"; 

const DatePickerField = ({ selectedDate, onChange }) => {

  const CustomInput = forwardRef(({ value, onClick }, ref) => (
    <TextField
      className="date-field"
      label="Select Date"
      variant="outlined"
      value={value}
      onClick={onClick}
      inputRef={ref}
      readOnly
      InputProps={{
        endAdornment: (
          <span onClick={onClick} style={{ cursor: "pointer" }}>
            <FaCalendarAlt color="darkgreen" />
          </span>
        ),
      }}
    />
  ));

  return (
    <DatePicker
      selected={selectedDate}
      onChange={onChange}
      customInput={<CustomInput />}
    />
  );
};

export default DatePickerField;
