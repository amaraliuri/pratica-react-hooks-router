import styled from 'styled-components';

export const StyledFooter = styled.footer`
  /* (2) Cor de fundo personalizável */
  background-color: ${props => props.bgColor || 'lightblue'}; 
  
  /* (3) Cor do texto personalizável */
  color: ${props => props.textColor || 'black'};

  /* (1) Texto centralizado */
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;

  /* Estética básica para não ser apenas uma linha */
  padding: 20px;
  width: 100%;
  margin-top: auto; /* Empurra o footer para o final se estiver em um flex container */

  p {
    margin: 0;
    font-weight: bold;
  }
`;