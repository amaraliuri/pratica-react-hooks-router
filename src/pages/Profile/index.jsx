import { useContext } from 'react';
import { UserContext } from '../../contexts/UserContext';
import { AgeContext } from '../../contexts/AgeContext';
import { Container } from './styled'
import Header from '../../components/Header'
import Title from './../../components/Title'

export default function Profile() {

    const { user } = useContext(UserContext)
    const { age } = useContext(AgeContext)

    return (
        <Container>
            <Header title="Profile"/>
            <Title text="Página de Perfil" backcolor="violet" color="white"/>
            
            <h3> {user.name}</h3>
            <h3> {age} anos</h3>
        </Container>
    )
}