import React from "react";
import { StyledFooter } from './styled';

export default function Footer({ text, backgroundColor, color }) {
  return (
    // Passamos as props para o componente estilizado
    <StyledFooter bgColor={backgroundColor} textColor={color}>
      <p>{text}</p>
    </StyledFooter>
  );
}