import React from 'react';
import styled from 'styled-components';

const Input = ({ type, name, placeholder, id, onChange, value }) => {
  return (
    <StyledWrapper>
      <input
        type={type}
        name={name}
        id={id}
        className="input"
        placeholder={placeholder}
        onChange={onChange}
        value={value}
      />
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .input {
   border: 2px solid black;
   padding: 15px;
   border-radius: 10px;
   background-color: black;
   font-size: medium;
   font-weight: bold;
   color: white;
   text-align: center;
   box-shadow: 5px 5px #888888;
  }

  .input:focus {
   border:black
   outline-color: white;
   background-color: white;
   color: black;
   
  }`;

export default Input;
