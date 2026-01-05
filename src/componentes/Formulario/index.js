import CampoTexto from '../CampoTexto'
import LinhaSuspensa from '../ListaSuspensa'
import './Formulario.css'

const Formulario = () => {

    const times =[
        'Programação',
        'Front-End',
        'Data Science',
        'DevOps',
        'UX e Design',
        'Mobile',
        'Inovação e Gestão',
    ];

    return (
        <section>
            <form>
                <CampoTexto label="Nome" placeholder="Digite seu nome: " />
                <CampoTexto label="Cargo" placeholder="Digite seu cargo: " />
                <CampoTexto label="Imagem" placeholder="Digite endereço da imagem: " />
                <LinhaSuspensa itens={times}/>
            </form>
        </section>
    )
}
export default Formulario