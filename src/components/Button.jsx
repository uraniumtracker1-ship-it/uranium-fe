import React from 'react';
import styled from 'styled-components';

const Button = ({text, href}) => {
  return (
    <StyledWrapper>
      <a className="btn" href={href}> {text}
      </a>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .btn {
   /* width: 5.3em; */
   padding: 6px 12px;
   display: flex;
   align-items: center;
   width: fit-content;
   /* height: 2em; */
   /* margin: 0.5em; */
   background: #27ECAB;
   color: black;
   border: none;
   border-radius: 0.325em;
   font-size: 16px;
   font-weight: 500;
   cursor: pointer;
   position: relative;
   z-index: 1;
   overflow: hidden;
  }

  a:hover {
   color: black;
  }

  a:after {
   content: "";
   background: white;
   position: absolute;
   z-index: -1;
   left: -20%;
   right: -20%;
   top: 0;
   bottom: 0;
   transform: skewX(-45deg) scale(0, 1);
   transition: all 0.5s;
  }

  a:hover:after {
   transform: skewX(-45deg) scale(1, 1);
   -webkit-transition: all 0.5s;
   transition: all 0.5s;
  }`;

export default Button;
