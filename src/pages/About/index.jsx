import React, { useContext } from 'react';
import { AgeContext } from '../../contexts/AgeContext';
import { Container } from '../Home/styled';
import Header from '../../components/Header';
import Title from '../../components/Title';

export default function About() {
  const { age, setAge } = useContext(AgeContext); // Consome o contexto

  return (
    <Container>
      <Header title="About" />
      <Title text="Página sobre nós" backcolor="blue" color="white" />

      <h3>Idade salva no sistema: <strong>{age}</strong></h3>
      
      <label><h3>Alterar Idade:</h3> </label>
      <input 
        type="number" 
        value={age} 
        onChange={(e) => setAge(parseInt(e.target.value))} 
      />
    </Container>
  );
}